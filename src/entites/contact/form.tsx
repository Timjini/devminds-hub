'use client'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, type SubmitHandler } from "react-hook-form"
import { useContact } from "./hook"
import { contactSchema } from "./schema"
import { IContact } from "./types"

export default function Form() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IContact>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "general_enquiry",
      message: "",
    },
  })

  const { contactMutation } = useContact()

  const onSubmit: SubmitHandler<IContact> = (data) => {
    contactMutation.mutate(data, {
      onSuccess: () => {
        reset()
      },
    })
  }

  if (contactMutation.isSuccess) {
    return (
      <div className="rounded border border-green-300 bg-green-50 p-6 text-green-800 space-y-3">
        <p className="font-semibold">Success! Your message has been sent.</p>
        <p className="text-sm">We have received your enquiry and will get back to you soon.</p>
        <button
          type="button"
          onClick={() => contactMutation.reset()}
          className="underline text-sm font-medium"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {contactMutation.isError && (
        <div
          role="alert"
          className="mb-4 rounded border border-red-300 bg-red-50 p-4 text-red-800 space-y-1"
        >
          <p className="font-semibold">Error sending message.</p>
          <p className="text-sm">
            {contactMutation.error instanceof Error
              ? contactMutation.error.message
              : "Something went wrong. Please try again."}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 p-2 md:p-4 gap-2 md:gap-4">
        <div className="flex flex-col">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            {...register("name")}
            className="border border-stone-200 py-4 px-2 shadow-md"
            placeholder="What should we call you?"
          />
          {errors.name?.message && (
            <p className="text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            {...register("email")}
            placeholder="your@email.com"
            className="border border-stone-200 py-4 px-2 shadow-md"
          />
          {errors.email?.message && (
            <p className="text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            placeholder="+44 ..."
            className="border border-stone-200 py-4 px-2 shadow-md"
            {...register("phone")}
          />
          {errors.phone?.message && (
            <p className="text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="subject">Subject</label>
          <select
            id="subject"
            {...register("subject")}
            className="border border-stone-200 py-4 px-2 shadow-md"
          >
            <option value="general_enquiry">General Enquiry</option>
            <option value="join_the_academy">Joining the Academy</option>
          </select>
          {errors.subject?.message && (
            <p className="text-sm text-red-600">{errors.subject.message}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            {...register("message")}
            className="border border-stone-200 py-4 px-2 shadow-md min-h-36"
            placeholder="relevant information or details..."
          />
          {errors.message?.message && (
            <p className="text-sm text-red-600">{errors.message.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={contactMutation.isPending}
        className="w-full bg-brand-primary text-white font-aldrich font-black uppercase tracking-[0.2em] py-6 flex items-center justify-center gap-3 hover:bg-brand-secondary transition-all shadow-lg shadow-red-700/20 px-8 disabled:opacity-50"
      >
        {contactMutation.isPending ? "Sending..." : "Submit"}
      </button>
    </form>
  )
}