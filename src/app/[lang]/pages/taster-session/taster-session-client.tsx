"use client";

import { TasterSessionForm } from "@/features/taster-session/ui/TasterSessionForm";

interface TasterSessionClientProps {
  trainingPackageId: number;
}

export function TasterSessionClient({ trainingPackageId }: TasterSessionClientProps) {
  return <TasterSessionForm trainingPackageId={trainingPackageId} />;
}
