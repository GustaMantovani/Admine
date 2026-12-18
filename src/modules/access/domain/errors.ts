import { AdmineError } from "../../../platform/errors";

export class Forbidden extends AdmineError {}
export class UnknownSource extends AdmineError {}
export class SourceAlreadyRegistered extends AdmineError {}
export class ReadOnlyAdminRepository extends AdmineError {}
export class CrossSourceGrant extends AdmineError {}
export class ChannelsNotSupported extends AdmineError {}
