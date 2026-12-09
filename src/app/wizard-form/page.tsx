// /app/wizard-form/page.tsx
"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

const ImpugnacionWizard = dynamic(() => import("./ImpugnacionWizard"));

export default function Page() {
  return (
    <Suspense fallback={<main role="status" className="relative z-10 mx-auto flex min-h-[65vh] max-w-7xl items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-[24px] border border-slate-200/80 bg-white/90 p-6 text-center shadow-sm backdrop-blur-xl">
        <div aria-hidden="true" className="mx-auto mb-4 h-10 w-10 rounded-full border-4 border-cyan-100 border-t-cyan-600 motion-safe:animate-spin" />
        <h1 className="text-lg font-bold text-slate-900">Preparando tu solicitud</h1>
        <p className="mt-2 text-sm text-slate-600">Estamos cargando el formulario de impugnación.</p>
      </div>
    </main>}>
      <ImpugnacionWizard />
    </Suspense>
  );
}
