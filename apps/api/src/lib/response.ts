import { API_CONFIG } from '../config/app.config';
import type { ApiErrorResponse } from '../types/api.types';

/**
 * Creates a standardized JSON HTTP response for Worker endpoints.
 */
export function jsonResponse<T>(payload: T, status = 200, extraHeaders?: HeadersInit): Response {
	const headers = new Headers(API_CONFIG.defaultHeaders);
	if (extraHeaders) {
		new Headers(extraHeaders).forEach((value, key) => {
			headers.set(key, value);
		});
	}

	return new Response(JSON.stringify(payload), { status, headers });
}

/**
 * Creates a consistent JSON error response without exposing internal details.
 */
export function errorResponse(message: string, status = 500, extraHeaders?: HeadersInit): Response {
	const body: ApiErrorResponse = {
		success: false,
		message,
	};

	return jsonResponse(body, status, extraHeaders);
}
