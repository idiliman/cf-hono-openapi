import type { AppOpenApi } from "./types";
import { Scalar } from "@scalar/hono-api-reference";
import packageJSON from "../../package.json";

export default function configureOpenApi(app: AppOpenApi) {
  app.doc("/doc", {
    openapi: "3.0.0",
    info: {
      version: packageJSON.version,
      title: "My API",
    },
  });

  app.get("/scalar", Scalar({
    url: "/doc",
    theme: "elysiajs",
  }));
}
