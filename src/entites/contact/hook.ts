import { CONTACT } from "@/app/utils/appGlobal";
import { api } from "@/lib/api-client";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { ContactRequest, ContactResponse } from "./types";

export const useContact  = () => {
    const contactMutation = useMutation({
        mutationFn: async (credentials: ContactRequest) => {
          return await api.post<ContactResponse, ContactRequest>(CONTACT, credentials)
        },
        onSuccess: async () => {
            toast.success("Received succesfully");
        },
        onError: (error) => {
          toast.error("Opps something went wrong!")
          console.error('Taster session Mutation Error:', error);
        }
      });
    
      return {contactMutation};
}