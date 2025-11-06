import React, { Suspense } from "react";
import HomeContent from "@/components/Home/Content";
import { Loader2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Suspense
        fallback={
          <div className=" h-screen w-full flex items-center justify-center">
            <Loader2 className="animate-spin" size={36} />
          </div>
        }>
        <HomeContent />
      </Suspense>
    </main>
  );
}
