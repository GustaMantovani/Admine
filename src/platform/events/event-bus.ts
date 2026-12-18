import type { Logger } from "../logger";

export type DomainEvent = { readonly type: string };

export type Unsubscribe = () => void;

export type EventOfType<E extends DomainEvent, T extends E["type"]> = Extract<
	E,
	{ type: T }
>;

export type EventHandler<E extends DomainEvent> = (
	event: E,
) => void | Promise<void>;

export interface EventPublisher<E extends DomainEvent> {
	publish(event: E): void;
}

export interface EventSubscriber<E extends DomainEvent> {
	subscribe<T extends E["type"]>(
		type: T,
		handler: EventHandler<EventOfType<E, T>>,
	): Unsubscribe;
}

export interface EventBus<E extends DomainEvent>
	extends EventPublisher<E>,
		EventSubscriber<E> {}

export class InMemoryEventBus<E extends DomainEvent> implements EventBus<E> {
	constructor(private readonly logger: Logger) {}

	publish(event: E): void {
		throw new Error("Not implemented");
	}

	subscribe<T extends E["type"]>(
		type: T,
		handler: EventHandler<EventOfType<E, T>>,
	): Unsubscribe {
		throw new Error("Not implemented");
	}
}
