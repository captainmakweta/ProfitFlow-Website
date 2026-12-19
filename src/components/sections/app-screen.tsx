import Image from "next/image";
import { cn } from "@/utils/cn";

type AppScreenProps = {
  name: "home" | "sales" | "stock" | "expenses" | "reports";
  locale: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

/** A current screen of the app, in the visitor's language. */
export function AppScreen({ name, locale, alt, priority, className }: AppScreenProps) {
  return (
    <Image
      src={`/assets/screens/${name}-${locale}.jpg`}
      alt={alt}
      width={390}
      height={816}
      priority={priority}
      sizes="260px"
      className={cn("h-auto rounded-2xl border border-slate-300", className)}
    />
  );
}
