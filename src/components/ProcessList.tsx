import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Processes } from '@uipath/uipath-typescript/processes';
import type { ProcessGetResponse } from '@uipath/uipath-typescript/processes';
import type { PaginatedResponse } from '@uipath/uipath-typescript/core';

const PAGE_SIZE = 20;

export function ProcessList() {
  const { sdk, logout } = useAuth();
  const processes = useMemo(() => new Processes(sdk), [sdk]);

  const [items, setItems] = useState<ProcessGetResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await processes.getAll({ pageSize: PAGE_SIZE, jumpToPage: currentPage }) as PaginatedResponse<ProcessGetResponse>;
        if (!cancelled) {
          setItems(result.items);
          setHasNextPage(result.hasNextPage);
          setTotalCount(result.totalCount ?? null);
          setTotalPages(result.totalPages ?? null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load processes');
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [processes, currentPage]);

  const lastPage = totalPages ?? (hasNextPage ? currentPage + 1 : currentPage);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Orchestrator Processes</h1>
          {totalCount !== null && (
            <p className="text-sm text-gray-500 mt-0.5">{totalCount} process{totalCount !== 1 ? 'es' : ''} total</p>
          )}
        </div>
        <button
          type="button"
          onClick={logout}
          className="text-sm text-gray-500 hover:text-gray-700 border border-gray-300 rounded px-3 py-1.5 hover:bg-gray-50 transition-colors"
        >
          Sign out
        </button>
      </header>

      <main className="px-6 py-6 max-w-6xl mx-auto">
        {/* Error state */}
        {error && (
          <div className="mb-4 rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && (
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-16 rounded-lg bg-gray-200 animate-pulse" />
            ))}
          </div>
        )}

        {/* Process table */}
        {!isLoading && !error && items.length === 0 && (
          <p className="text-sm text-gray-500 text-center py-16">No processes found.</p>
        )}

        {!isLoading && items.length > 0 && (
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Package</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Version</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Folder</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Framework</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((proc) => (
                  <tr key={proc.id ?? proc.key} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-gray-900">{proc.name}</span>
                        {proc.isLatestVersion && (
                          <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                            Latest
                          </span>
                        )}
                      </div>
                      {proc.description && (
                        <p className="text-xs text-gray-500 mt-0.5 truncate max-w-xs">{proc.description}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{proc.packageKey ?? '—'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 font-mono">{proc.packageVersion ?? '—'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{proc.folderName ?? '—'}</td>
                    <td className="px-4 py-3">
                      {proc.packageType != null ? (
                        <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                          {String(proc.packageType)}
                        </span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{proc.targetFramework ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && (hasNextPage || currentPage > 1) && (
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-gray-500">
              Page {currentPage}{totalPages ? ` of ${totalPages}` : ''}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => p + 1)}
                disabled={!hasNextPage && currentPage >= lastPage}
                className="px-3 py-1.5 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}