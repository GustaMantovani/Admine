import { z } from "zod";

export const LOG_LEVELS = ["debug", "info", "warn", "error"] as const;
export type LogLevel = (typeof LOG_LEVELS)[number];

export type LogFields = Record<string, unknown>;

export const LoggingConfigSchema = z.object({
	level: z.enum(LOG_LEVELS).default("info"),
	file: z.string().optional(),
});

export type LoggingConfig = z.infer<typeof LoggingConfigSchema>;

export interface Logger {
	debug(message: string, fields?: LogFields): void;
	info(message: string, fields?: LogFields): void;
	warn(message: string, fields?: LogFields): void;
	error(message: string, fields?: LogFields): void;
	child(scope: string): Logger;
}

export class ConsoleLogger implements Logger {
	constructor(
		private readonly config: LoggingConfig,
		private readonly scope?: string,
	) {}

	debug(message: string, fields?: LogFields): void {
		throw new Error("Not implemented");
	}

	info(message: string, fields?: LogFields): void {
		throw new Error("Not implemented");
	}

	warn(message: string, fields?: LogFields): void {
		throw new Error("Not implemented");
	}

	error(message: string, fields?: LogFields): void {
		throw new Error("Not implemented");
	}

	child(scope: string): Logger {
		return new ConsoleLogger(this.config, scope);
	}
}
