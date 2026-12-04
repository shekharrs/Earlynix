import { env, createExecutionContext, waitOnExecutionContext, SELF } from 'cloudflare:test';
import { describe, it, expect } from 'vitest';
import worker from '../src/index';

const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

describe('Earlynix API Worker', () => {
	it('returns 200 and health payload on GET /api/v1/health', async () => {
		const response = await SELF.fetch('https://example.com/api/v1/health');
		expect(response.status).toBe(200);
		expect(response.headers.get('content-type')).toContain('application/json');

		const body = await response.json();
		expect(body).toEqual({
			success: true,
			message: 'Earlynix API is running',
			version: '1.0.0',
		});
	});

	it('returns 405 on unsupported method for /api/v1/health', async () => {
		const request = new IncomingRequest('https://example.com/api/v1/health', {
			method: 'POST',
		});
		const ctx = createExecutionContext();
		const response = await worker.fetch(request, env, ctx);
		await waitOnExecutionContext(ctx);

		expect(response.status).toBe(405);
		expect(response.headers.get('allow')).toBe('GET');
		expect(await response.json()).toEqual({
			success: false,
			message: 'Method not allowed',
		});
	});

	it('returns 404 JSON error for unknown routes', async () => {
		const rootResponse = await SELF.fetch('https://example.com/');
		expect(rootResponse.status).toBe(404);
		expect(rootResponse.headers.get('content-type')).toContain('application/json');
		expect(await rootResponse.json()).toEqual({
			success: false,
			message: 'Route not found',
		});

		const unknownApiResponse = await SELF.fetch('https://example.com/api/v1/unknown');
		expect(unknownApiResponse.status).toBe(404);
		expect(await unknownApiResponse.json()).toEqual({
			success: false,
			message: 'Route not found',
		});
	});
});
