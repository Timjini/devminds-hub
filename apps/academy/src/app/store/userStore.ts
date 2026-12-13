import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createUserSlice, UserSlice } from './slices/userSlice';
import { createTrainingPackageSlice, TrainingPackageSlice } from './slices/useTrainingPackageSlice';

// When adding new slice combine it in the store
// type StoreState = BookingSlice & UserSlice & UISlice;
type StoreState = UserSlice & TrainingPackageSlice;

export const useAppStore = create<StoreState>()(
  persist(
    (...a) => ({
      ...createUserSlice(...a),
      ...createTrainingPackageSlice(...a),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
      // Automatically update hasHydrated when storage is restored
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);