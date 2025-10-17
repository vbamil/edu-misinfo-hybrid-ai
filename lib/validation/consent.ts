import { z } from "zod";

export const consentSchema = z.object({
  consent: z.enum(["yes", "no"], {
    errorMap: () => ({ message: "Please select an option to continue." })
  })
});

export type ConsentFormValues = z.infer<typeof consentSchema>;
