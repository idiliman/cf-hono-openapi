import type { ListRoute } from "./tasks.routes";
import type { AppRouteHandler } from "@/lib/types";

export const list: AppRouteHandler<ListRoute> = (c) => {
  return c.json([{
    id: "1",
    name: "Task 1",
    done: false,
  }]);
};
