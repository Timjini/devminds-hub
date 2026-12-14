import { TASTER_SESSION_BOOKING } from "@/app/utils/appGlobal"; // Replace with your taster endpoint constant if separate
import { api } from "@/lib/api-client";
import { TasterSessionRequest, TasterSessionResponse } from "../model/types";

export async function bookTasterSession(
  payload: TasterSessionRequest
): Promise<TasterSessionResponse> {
  return api.post<TasterSessionResponse, TasterSessionRequest>(TASTER_SESSION_BOOKING, payload);
}