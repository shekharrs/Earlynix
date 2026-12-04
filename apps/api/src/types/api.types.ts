export interface HealthCheckResponse {
	success: true;
	message: string;
	version: string;
}

export interface ApiSuccessResponse<T = unknown> {
	success: true;
	message: string;
	data?: T;
}

export interface ApiErrorResponse {
	success: false;
	message: string;
}

export type RouteHandler = (
	request: Request,
	env: Env,
	ctx: ExecutionContext
) => Response | Promise<Response>;
