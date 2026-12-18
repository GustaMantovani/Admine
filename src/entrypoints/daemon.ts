import { runMigrations } from "../platform/db/migration-runner";
import { buildApp, MIGRATIONS } from "./composition-root";
import { createHttpApp, startHttpServer } from "./http/app";

const app = await buildApp();
runMigrations(app.db, MIGRATIONS);
await app.seedAccess();
app.messengers.registerSources();

await app.servers.reconcile();
const stopWatchingServers = app.servers.watchStatusChanges();

for (const watcher of app.watchers) await watcher.start();

await app.messengers.startAll({
	dispatcher: app.dispatcher,
	catalog: app.catalog,
	logger: app.logger.child("messaging"),
});
const stopBroadcast = app.broadcast.start();

const http = startHttpServer(
	createHttpApp({
		dispatcher: app.dispatcher,
		catalog: app.catalog,
		routes: app.routes,
		tokens: app.config.http.tokens,
		logger: app.logger.child("http"),
	}),
	app.config.http.listen,
);

async function shutdown(): Promise<void> {
	await http.stop();
	stopBroadcast();
	await app.messengers.stopAll();
	for (const watcher of app.watchers) watcher.stop();
	stopWatchingServers();
	app.db.close();
	process.exit(0);
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
