"use client";

import { Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

export function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-void/90 backdrop-blur-xl lg:hidden">
      <a
        href={SITE.phoneHref}
        className="flex min-h-[52px] items-center justify-center gap-2 bg-gold font-bold text-void"
      >
        <Phone className="h-5 w-5" />
        Call {SITE.phone}
      </a>
    </div>
  );
}
