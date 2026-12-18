import { AdmineError } from "../../../platform/errors";

export class NetworkNotFound extends AdmineError {}
export class AmbiguousNetwork extends AdmineError {}
export class MemberControlNotSupported extends AdmineError {}
export class NetworkUnavailable extends AdmineError {}
