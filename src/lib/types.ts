import type { Logger } from "pino";

export interface AppBindings {
  Bindings: Env;
  Variables: {
    logger: Logger;
  };
}
