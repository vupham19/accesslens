import { z } from "zod";

export const scanSchema = z.object({
  url: z.string().url(),
});