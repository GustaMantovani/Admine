export class AsyncMutex {
	async runExclusive<T>(task: () => Promise<T>): Promise<T> {
		throw new Error("Not implemented");
	}
}
