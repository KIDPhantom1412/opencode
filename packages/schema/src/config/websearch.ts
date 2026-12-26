export * as ConfigWebSearch from "./websearch.js"

import { Schema } from "effect"
import { WebSearch } from "../websearch.js"

export class Perplexity extends Schema.Class<Perplexity>("ConfigWebSearch.Perplexity")({
  search_type: Schema.Literals(["web", "fast"]).pipe(Schema.optional).annotate({
    description: 'Perplexity search type. Defaults to "web"; use "fast" for lower-cost, lower-latency search.',
  }),
}) {}

export class Info extends Schema.Class<Info>("ConfigWebSearch.Info")({
  provider: Schema.Union([
    Schema.Literal("random").annotate({
      description:
        "Reuse a randomly selected provider until it is rate limited, then switch to another available provider.",
    }),
    WebSearch.ID,
  ]),
  perplexity: Perplexity.pipe(Schema.optional).annotate({
    description: "Options for the built-in Perplexity search provider",
  }),
}) {}

export const Selection = Schema.Union([Schema.Literal(false), Info])
export type Selection = typeof Selection.Type
