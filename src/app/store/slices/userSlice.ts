import { User, UserState } from "@/entites/user/types";
import { StateCreator } from "zustand";

export interface UserSlice {
  user: User | null;
  hasHydrated: boolean;
  setUser: (user: UserState["user"]) => void;
  setHasHydrated: (val: boolean) => void;
  logout: () => void;
}

export const createUserSlice: StateCreator<UserSlice, [], [], UserSlice> = (set) => ({
  user: null,
  hasHydrated: false,
  
  // Actions
  setHasHydrated: (val) => set({ hasHydrated: val }),
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
});