import { z } from "zod";

export const HttpConfigSchema = z
	.object({
		listen: z.string().default("127.0.0.1:8080"),
		publicBaseUrl: z.url().default("http://127.0.0.1:8080"),
		tokens: z
			.array(z.object({ name: z.string().min(1), token: z.string().min(16) }))
			.default([]),
	})
	.prefault({});

export type HttpConfig = z.infer<typeof HttpConfigSchema>;
