import * as httpStatusPhrases from "@/constants/http-status-phrases";
import createMessageObjectSchema from "./create-message-object";

export const notFoundSchema = createMessageObjectSchema(httpStatusPhrases.NOT_FOUND);
