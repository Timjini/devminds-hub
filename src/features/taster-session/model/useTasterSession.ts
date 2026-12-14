"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { bookTasterSession } from "../api/bookTasterSession";
import { TasterSessionRequest, TasterSessionResponse } from "./types";

export function useTasterSession() {
  const bookingMutation = useMutation<
    TasterSessionResponse,
    Error,
    TasterSessionRequest
  >({
    mutationFn: bookTasterSession,
    onSuccess: () => {
      toast.success("Taster session booked successfully");
    },
    onError: (error) => {
      toast.error("Could not complete booking");
      console.error("Taster session mutation error:", error);
    },
  });

  return { bookingMutation };
}