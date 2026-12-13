import { TrainingPackage, TrainingPackageState } from "@/entites/training-package/types";
import { StateCreator } from "zustand";

export interface TrainingPackageSlice {
  trainingPackage: TrainingPackage | null;
  hasHydrated: boolean;
  trainingPackages: TrainingPackage[];
  setTrainingPackage: (trainingPackage: TrainingPackageState["trainingPackage"]) => void;
  setTrainingPackages: (packages: TrainingPackage[]) => void;
  setHasHydrated: (val: boolean) => void;
}

export const createTrainingPackageSlice: StateCreator<TrainingPackageSlice, [], [], TrainingPackageSlice> = (set) => ({
  trainingPackage: null,
  hasHydrated: false,
  trainingPackages: [],
  
  // Actions
  setHasHydrated: (val) => set({ hasHydrated: val }),
  setTrainingPackage: (trainingPackage) => set({ trainingPackage }),
  setTrainingPackages: (trainingPackages) => set({ trainingPackages }),
});