import { docsLoader, i18nLoader } from "@astrojs/starlight/loaders";
import { docsSchema, i18nSchema } from "@astrojs/starlight/schema";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { areas } from "./data/areas";

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      // A skill page has all of `skill`, `area` and `icon`. See `skills.ts`.
      extend: z.object({
        skill: z.string().optional(),
        area: z.enum(areas.map((area) => area.id)).optional(),
        icon: z.string().optional(),
      }),
    }),
  }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
