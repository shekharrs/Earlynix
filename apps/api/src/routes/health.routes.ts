import { API_CONFIG } from '../config/app.config';
import { errorResponse, jsonResponse } from '../lib/response';
import type { HealthCheckResponse } from '../types/api.types';

/**
 * Handles health check requests at GET /api/v1/health.
 */
export function handleHealthRoute(request: Request): Response {
	if (request.method !== 'GET') {
		return errorResponse('Method not allowed', 405, { Allow: 'GET' });
	}

	const payload: HealthCheckResponse = {
		success: true,
		message: 'Earlynix API is running',
		version: API_CONFIG.version,
	};

	return jsonResponse(payload, 200);
}
