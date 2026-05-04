# UiPath Orchestrator Process Monitor

A modern, real-time web application for monitoring and managing UiPath Orchestrator processes. Built with React, TypeScript, and the UiPath SDK, this application provides a beautiful, responsive interface for viewing and interacting with your automation processes.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/process-orchestrator-monitor-4)

## Features

- **Real-time Process Monitoring** - View all Orchestrator processes with live status updates
- **Modern UI/UX** - Beautiful, responsive interface built with Tailwind CSS and shadcn/ui components
- **Secure Authentication** - OAuth 2.0 PKCE flow integration with UiPath Cloud
- **Process Management** - View detailed process information, execution history, and metadata
- **Folder-based Organization** - Browse processes across different Orchestrator folders
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Type-safe Development** - Full TypeScript support with comprehensive type definitions

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Routing**: React Router v6
- **UiPath Integration**: @uipath/uipath-typescript SDK
- **Deployment**: Cloudflare Pages

## Prerequisites

- [Bun](https://bun.sh) runtime (v1.0 or higher)
- UiPath Cloud account with appropriate permissions
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd uipath-process-monit-fmap7lxvsyn3993hzuchl
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Configure environment variables**
   
   The `.env` file is pre-configured with UiPath Cloud credentials. Update if needed:
   ```env
   VITE_UIPATH_BASE_URL=https://staging.api.uipath.com
   VITE_UIPATH_ORG_NAME=your-org-name
   VITE_UIPATH_TENANT_NAME=your-tenant-name
   VITE_UIPATH_CLIENT_ID=your-client-id
   VITE_UIPATH_SCOPE=OR.Execution.Read OR.Folders OR.Jobs OR.Processes
   ```

4. **Start the development server**
   ```bash
   bun run dev
   ```

   The application will be available at `http://localhost:3000`

## Development

### Project Structure

```
src/
├── hooks/          # Custom React hooks (useAuth, etc.)
├── components/     # React components
│   └── ui/        # shadcn/ui components
├── App.tsx        # Main application component
├── main.tsx       # Application entry point
└── index.css      # Global styles and Tailwind imports
```

### Available Scripts

- `bun run dev` - Start development server with hot reload
- `bun run build` - Build production bundle
- `bun run preview` - Preview production build locally
- `bun run lint` - Run ESLint for code quality checks

### Authentication Flow

The application uses OAuth 2.0 PKCE flow for secure authentication:

1. User clicks "Sign in with UiPath"
2. Redirected to UiPath Cloud login
3. After successful authentication, redirected back with authorization code
4. SDK exchanges code for access token
5. Token stored in sessionStorage with automatic refresh

The `useAuth` hook provides authentication state and methods:

```typescript
const { isAuthenticated, isLoading, sdk, login, logout, error } = useAuth();
```

### Using the UiPath SDK

Import services from subpath exports:

```typescript
import { Processes } from '@uipath/uipath-typescript/processes';
import { useAuth } from '@/hooks/useAuth';

function MyComponent() {
  const { sdk } = useAuth();
  const processes = useMemo(() => new Processes(sdk), [sdk]);
  
  // Fetch processes
  const result = await processes.getAll({ folderId: 123 });
}
```

### Adding New Features

1. Create components in `src/components/`
2. Use shadcn/ui components from `@/components/ui/`
3. Follow the existing patterns for SDK integration
4. Ensure proper error handling and loading states
5. Test authentication flow and API interactions

## Deployment

### Cloudflare Pages

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/process-orchestrator-monitor-4)

This project is configured for deployment to Cloudflare Pages.

**Automatic Deployment:**

1. Connect your repository to Cloudflare Pages
2. Configure build settings:
   - **Build command**: `bun run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/`

3. Add environment variables in Cloudflare dashboard:
   - `VITE_UIPATH_BASE_URL`
   - `VITE_UIPATH_ORG_NAME`
   - `VITE_UIPATH_TENANT_NAME`
   - `VITE_UIPATH_CLIENT_ID`
   - `VITE_UIPATH_SCOPE`

4. Deploy - Cloudflare will automatically build and deploy on every push

**Manual Deployment:**

```bash
# Build the project
bun run build

# Deploy using Wrangler CLI
bunx wrangler pages deploy dist
```

### Production Considerations

- Ensure OAuth redirect URI matches your production domain
- Configure appropriate UiPath OAuth scopes for your use case
- Enable HTTPS (automatic with Cloudflare Pages)
- Set up custom domain if needed
- Monitor application performance and errors

## OAuth Scopes

The application requires the following UiPath OAuth scopes:

- `OR.Execution.Read` - Read process execution data
- `OR.Folders` - Access folder information
- `OR.Jobs` - View job details
- `OR.Processes` - Read process definitions
- `OR.Administration.Read` - Read administrative data
- `OR.Assets.Read` - Access asset information
- `OR.Queues.Read` - View queue data

Update scopes in `.env` and `uipath.json` as needed for your requirements.

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Check the [UiPath SDK documentation](https://docs.uipath.com)
- Review existing issues in the repository
- Create a new issue with detailed information

## Acknowledgments

- Built with [UiPath TypeScript SDK](https://www.npmjs.com/package/@uipath/uipath-typescript)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Powered by [Cloudflare Pages](https://pages.cloudflare.com)