"use client"; 
import { useAppStore } from "@/app/store/userStore";
import { TRAININGPACKAGES } from "@/app/utils/appGlobal";
import { api } from "@/lib/api-client";
import { useQuery } from "@tanstack/react-query";
import { TrainingPackageDataResponse } from "./types";

export const useGetTrainingPackages = (options?: { enabled?: boolean }) => {
    return useQuery({
        queryKey: ['packageData'],
        queryFn: async () => {
            // check store before fetching.
            const store = useAppStore.getState();
            
            if (store.trainingPackages.length > 0) {
                return { data: store.trainingPackages } as TrainingPackageDataResponse;
            }

            // fetch data
            const response = await api.get<TrainingPackageDataResponse>(TRAININGPACKAGES);
            
            // update store.
            if (response?.data) {
                useAppStore.getState().setTrainingPackages(response.data);
            }
            
            return response;
        },
        staleTime: 1000 * 60 * 5,
        ...options,
    });
}