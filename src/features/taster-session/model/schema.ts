import { z } from "zod";

export const tasterSchema = z
  .object({
    requesterType: z.enum(["athlete", "parent"]),
    firstName: z.string().trim().min(1, "First name is required"),
    lastName: z.string().trim().min(1, "Last name is required"),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z.string().trim().min(5, "Phone number is required"),
    birthDate: z.string().min(1, "Birth date is required"),
    athleteFullName: z.string().trim().optional(),
    tasterSessionDate: z.string().min(1, "Please select a session date"),
    healthIssues: z.string().optional(),
    registrationConfirmation: z.boolean().optional(),
    policyAgreement: z.boolean().refine((val) => val === true, {
      message: "You must agree to the Terms and Privacy Policy",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.requesterType === "parent" && !data.athleteFullName?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["athleteFullName"],
        message: "Athlete full name is required for parent bookings",
      });
    }
  });

export type TasterFormValues = z.infer<typeof tasterSchema>;