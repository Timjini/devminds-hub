"use client";

import { eventDates } from "@/app/data/temp";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { TasterFormValues, tasterSchema } from "../model/schema";
import { TasterSessionRequest } from "../model/types";
import { useTasterSession } from "../model/useTasterSession";

interface TasterSessionFormProps {
  trainingPackageId: number;
}

const inputClass =
  "w-full rounded-lg border border-stone-300 bg-white px-3.5 py-3 text-sm text-stone-900 shadow-sm outline-none transition focus:border-red-700 focus:ring-2 focus:ring-red-700/20 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100";

const labelClass =
  "block text-sm font-medium text-stone-800 dark:text-stone-200 mb-1.5";

const errorClass = "mt-1 text-xs font-medium text-red-600 dark:text-red-400";

export function TasterSessionForm({ trainingPackageId }: TasterSessionFormProps) {
 const [nowMs, setNowMs] = useState<number | null>(null);

 // useEffect(() => {
 //    setNowMs(Date.now());
 //  }, []);
  const { bookingMutation } = useTasterSession();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<TasterFormValues>({
    resolver: zodResolver(tasterSchema),
    defaultValues: {
      requesterType: "athlete",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      birthDate: "",
      athleteFullName: "",
      tasterSessionDate: "",
      healthIssues: "",
      registrationConfirmation: false,
      policyAgreement: false,
    },
  });

  const currentRole = useWatch({
    control,
    name: "requesterType",
  });

  const isPending = bookingMutation.isPending;

  async function onSubmit(data: TasterFormValues) {
    const payload: TasterSessionRequest = {
      ...data,
      trainingPackageId,
    };

    try {
      await bookingMutation.mutateAsync(payload);
      reset();
    } catch {
      // Handled in useTasterSession onError
    }
  }

  if (bookingMutation.isSuccess) {
    return (
      <div
        role="status"
        className="mt-10 rounded-xl border border-emerald-300 bg-emerald-50 p-6 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100 space-y-3"
      >
        <p className="text-lg font-bold">Success! Your taster session is booked.</p>
        <p className="text-sm opacity-90">
          We have received your request and will send confirmation details shortly.
        </p>
        <button
          type="button"
          onClick={() => bookingMutation.reset()}
          className="inline-flex items-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 transition"
        >
          Book another session
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mt-10 space-y-8 text-stone-900 dark:text-stone-100"
    >
      {bookingMutation.isError && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
        >
          <p className="text-sm font-bold">Error submitting booking</p>
          <p className="mt-1 text-sm">
            {bookingMutation.error?.message || "Something went wrong. Please try again."}
          </p>
        </div>
      )}

      {/* ROLE SELECTION */}
      <fieldset className="space-y-3">
        <legend className="text-lg font-semibold">I am...</legend>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-200 p-4 shadow-sm transition has-[:checked]:border-red-700 has-[:checked]:ring-2 has-[:checked]:ring-red-700/20 dark:border-stone-800">
            <input
              type="radio"
              value="parent"
              {...register("requesterType")}
              className="mt-1 h-4 w-4 accent-red-700"
            />
            <div>
              <p className="font-bold">a Parent of an Athlete(s)</p>
              <p className="text-sm text-stone-500 dark:text-stone-400">
                For athletes under 18.
              </p>
            </div>
          </label>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-200 p-4 shadow-sm transition has-[:checked]:border-red-700 has-[:checked]:ring-2 has-[:checked]:ring-red-700/20 dark:border-stone-800">
            <input
              type="radio"
              value="athlete"
              {...register("requesterType")}
              className="mt-1 h-4 w-4 accent-red-700"
            />
            <div>
              <p className="font-bold">an Athlete</p>
              <p className="text-sm text-stone-500 dark:text-stone-400">
                For all athletes.
              </p>
            </div>
          </label>
        </div>
        {errors.requesterType?.message && (
          <p className={errorClass}>{errors.requesterType.message}</p>
        )}
      </fieldset>

      <hr className="border-stone-200 dark:border-stone-800" />

      {/* CONDITIONAL FIELDS: ATHLETE */}
      {currentRole === "athlete" && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="firstName" className={labelClass}>
              First Name
            </label>
            <input
              id="firstName"
              placeholder="Adam"
              className={inputClass}
              {...register("firstName")}
            />
            {errors.firstName?.message && (
              <p className={errorClass}>{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="lastName" className={labelClass}>
              Last Name
            </label>
            <input
              id="lastName"
              placeholder="Smith"
              className={inputClass}
              {...register("lastName")}
            />
            {errors.lastName?.message && (
              <p className={errorClass}>{errors.lastName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="example@gmail.com"
              className={inputClass}
              {...register("email")}
            />
            {errors.email?.message && (
              <p className={errorClass}>{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="555 123-4567"
              className={inputClass}
              {...register("phone")}
            />
            {errors.phone?.message && (
              <p className={errorClass}>{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="birthDate" className={labelClass}>
              Birth Date
            </label>
            <input
              id="birthDate"
              type="date"
              className={inputClass}
              {...register("birthDate")}
            />
            {errors.birthDate?.message && (
              <p className={errorClass}>{errors.birthDate.message}</p>
            )}
          </div>
        </div>
      )}

      {/* CONDITIONAL FIELDS: PARENT */}
      {currentRole === "parent" && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="parentFirstName" className={labelClass}>
              Parent First Name
            </label>
            <input
              id="parentFirstName"
              placeholder="Adam"
              className={inputClass}
              {...register("firstName")}
            />
            {errors.firstName?.message && (
              <p className={errorClass}>{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="parentLastName" className={labelClass}>
              Parent Last Name
            </label>
            <input
              id="parentLastName"
              placeholder="Williams"
              className={inputClass}
              {...register("lastName")}
            />
            {errors.lastName?.message && (
              <p className={errorClass}>{errors.lastName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="parentEmail" className={labelClass}>
              Parent Email
            </label>
            <input
              id="parentEmail"
              type="email"
              placeholder="example@email.com"
              className={inputClass}
              {...register("email")}
            />
            {errors.email?.message && (
              <p className={errorClass}>{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="parentPhone" className={labelClass}>
              Parent Phone Number
            </label>
            <input
              id="parentPhone"
              type="tel"
              placeholder="+44 1172 345678"
              className={inputClass}
              {...register("phone")}
            />
            {errors.phone?.message && (
              <p className={errorClass}>{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="athleteFullName" className={labelClass}>
              Athlete Full Name
            </label>
            <input
              id="athleteFullName"
              placeholder="Sarah Williams"
              className={inputClass}
              {...register("athleteFullName")}
            />
            {errors.athleteFullName?.message && (
              <p className={errorClass}>{errors.athleteFullName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="athleteBirthDate" className={labelClass}>
              Athlete Birth Date
            </label>
            <input
              id="athleteBirthDate"
              type="date"
              className={inputClass}
              {...register("birthDate")}
            />
            {errors.birthDate?.message && (
              <p className={errorClass}>{errors.birthDate.message}</p>
            )}
          </div>
        </div>
      )}

      {/* COMMON FIELDS */}
      <div className="grid grid-cols-1 gap-6">
        <div>
          <label htmlFor="tasterSessionDate" className={labelClass}>
            Select a Date
          </label>
          <select
            id="tasterSessionDate"
            className={`${inputClass} h-14`}
            {...register("tasterSessionDate")}
          >
            <option value="">Choose a session date</option>
           {eventDates.map((dateStr, idx) => {
            const isPast = nowMs !== null ? new Date(dateStr).getTime() < nowMs : false;
            return (
                <option
                key={idx}
                value={dateStr}
                disabled={isPast}
                className={isPast ? "text-stone-400" : ""}
                >
                {new Date(dateStr)
                    .toLocaleDateString("en-GB", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                    })
                    .toUpperCase()}
                </option>
            );
            })}
          </select>
          {errors.tasterSessionDate?.message && (
            <p className={errorClass}>{errors.tasterSessionDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="healthIssues" className={labelClass}>
            Injuries or Allergies, or other useful information.
          </label>
          <textarea
            id="healthIssues"
            placeholder="Please let us know about any health issues..."
            className={`${inputClass} min-h-30`}
            {...register("healthIssues")}
          />
          {errors.healthIssues?.message && (
            <p className={errorClass}>{errors.healthIssues.message}</p>
          )}
        </div>

        {/* CHECKBOXES */}
        <div className="space-y-4">
          <div>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded accent-red-700"
                {...register("registrationConfirmation")}
              />
              <span className="text-sm text-stone-700 dark:text-stone-300">
                I confirm my registration to the academy. (Optional)
              </span>
            </label>
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded accent-red-700"
                {...register("policyAgreement")}
              />
              <span className="text-sm text-stone-700 dark:text-stone-300">
                I agree to the{" "}
                <a href="#" className="underline">
                  Terms
                </a>{" "}
                and{" "}
                <a href="#" className="underline">
                  Privacy Policy
                </a>
                .
              </span>
            </label>
            {errors.policyAgreement?.message && (
              <p className={errorClass}>{errors.policyAgreement.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* SUBMIT BUTTON */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-brand-primary text-white font-aldrich font-black uppercase tracking-[0.2em] py-6 flex items-center justify-center gap-3 hover:bg-brand-secondary transition-all shadow-lg shadow-red-700/20 px-8"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Booking
          </>
        )}
      </button>
    </form>
  );
}
