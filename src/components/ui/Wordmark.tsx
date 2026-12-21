import Image from "next/image";
import { cn } from "@/lib/cn";

/** The approved GLOBAL Access lockup, shared by every site logo placement. */
export function GlobalLogo({ className, alt = "", eager = false }: { className?: string; alt?: string; eager?: boolean }) {
  return <Image src="/images/global-access-lockup.png" alt={alt} width={1600} height={533} sizes="(min-width: 640px) 288px, 208px" loading={eager ? "eager" : "lazy"} className={cn("h-auto w-52 shrink-0 mix-blend-lighten", className)} />;
}

export function HeaderWordmark() {
  return <GlobalLogo eager className="w-40 sm:w-52" />;
}
