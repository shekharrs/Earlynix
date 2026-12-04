import { API_CONFIG } from './config/app.config';
import { errorResponse } from './lib/response';
import { handleHealthRoute } from './routes/health.routes';
import type { RouteHandler } from './types/api.types';

const ROUTE_HANDLERS: Record<string, RouteHandler> = {
	[`${API_CONFIG.prefix}/health`]: (request) => handleHealthRoute(request),
};

function normalizePathname(pathname: string): string {
	return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
}

export default {
	async fetch(request, env, ctx): Promise<Response> {
		try {
			const url = new URL(request.url);
			const pathname = normalizePathname(url.pathname);
			const handler = ROUTE_HANDLERS[pathname];

			if (!handler) {
				return errorResponse('Route not found', 404);
			}

			return await handler(request, env, ctx);
		} catch {
			return errorResponse('Internal server error', 500);
		}
	},
} satisfies ExportedHandler<Env>;
