import { z } from "zod";
import {
	type AnyCommandDefinition,
	defineCommand,
} from "../command-definition";

const TargetArgs = z.object({ server: z.string().optional() });
const PathArgs = TargetArgs.extend({ path: z.string().min(1) });
const PathsArgs = TargetArgs.extend({
	paths: z.array(z.string().min(1)).min(1),
});

export const fileCommands: AnyCommandDefinition[] = [
	defineCommand({
		name: "files.ls",
		description: "List a directory",
		args: TargetArgs.extend({ path: z.string().default(".") }),
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.cat",
		description: "Print a file",
		args: PathArgs,
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.write",
		description: "Replace an existing file's content",
		args: PathArgs.extend({ content: z.string() }),
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.touch",
		description: "Create an empty file",
		args: PathArgs,
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.mkdir",
		description: "Create a directory",
		args: PathArgs,
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.rename",
		description: "Rename a file or directory",
		args: PathArgs.extend({ newName: z.string().min(1) }),
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.mv",
		description: "Move files or directories into a directory",
		args: PathsArgs.extend({ targetDirectory: z.string().min(1) }),
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.cp",
		description: "Copy files or directories into a directory",
		args: PathsArgs.extend({ targetDirectory: z.string().min(1) }),
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.rm",
		description: "Delete files or directories",
		args: PathsArgs,
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.download",
		description: "Download a file from the server",
		args: PathArgs,
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "files.upload",
		description: "Upload the attached file to a path on the server",
		args: PathArgs,
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "mods.install",
		description: "Download a mod into the server's mods directory",
		args: TargetArgs.extend({ url: z.url() }),
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "mods.list",
		description: "List the server's mods",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "mods.remove",
		description: "Remove a mod from the server",
		args: TargetArgs.extend({ name: z.string().min(1) }),
		requiredRole: "admin",
		targetsServer: true,
		requires: "files",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
];
