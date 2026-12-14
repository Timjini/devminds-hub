'use client'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, type SubmitHandler } from "react-hook-form"
import { useContact } from "./hook"
import { contactSchema } from "./schema"
import { IContact } from "./types"

export default function Form(){

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  })

  const { contactMutation } = useContact();

  const onSubmit: SubmitHandler<IContact> = (data) =>  contactMutation.mutate(data);


    return(
        <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 p-2 md:p-4 gap-2 md:gap-4">
            <div className="flex flex-col">
                <label>Name</label>
                <input {...register("name")} 
                    className="border border-stone-200 py-4 px-2 shadow-md"
                    placeholder="What should we call you?"
                />
                <p className="text-sm text-red-600">{errors.name?.message}</p>
            </div>

            <div className="flex flex-col">
                <label>Email</label>
                <input {...register("email")} 
                    placeholder="your@email.com"
                    className="border border-stone-200 py-4 px-2 shadow-md"/>
                <p className="text-sm text-red-600">{errors.email?.message}</p>
            </div>

            <div className="flex flex-col">
                <label>Phone</label>
                <input
                    type="phone"
                    placeholder="+44 ..."
                    className="border border-stone-200 py-4 px-2 shadow-md"
                    {...register("phone")}
                />
                <p className="text-sm text-red-600">{errors.phone?.message}</p>
            </div>

            <div className="flex flex-col">
                <label>Subject</label>
                <select {...register("subject")} className="border border-stone-200 py-4 px-2 shadow-md">
                    <option value="general_enquiry">General Enquiry</option>
                    <option value="join_the_academy">Joining the Academy</option>
                </select>
            </div>

            <div className="flex flex-col">
                <label>Message</label>
                <textarea {...register("message")} 
                    className="border border-stone-200 py-4 px-2 shadow-md min-h-36"
                    placeholder="relevant information or details..."
                />
                <p className="text-sm text-red-600">{errors.message?.message}</p>
            </div>
        </div>

            <button type="submit" className="w-full bg-brand-primary text-white font-aldrich font-black uppercase tracking-[0.2em] py-6 flex items-center justify-center gap-3 hover:bg-brand-secondary transition-all shadow-lg shadow-red-700/20 px-8">
                Submit
            </button>
        </form>
    )
}