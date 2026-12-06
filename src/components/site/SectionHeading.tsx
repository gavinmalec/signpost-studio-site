import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 md:mb-16",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className,
      )}
    >
      <p className={cn("eyebrow-badge mb-5", align === "center" && "justify-center")}>
        <span className="overflow-hidden" aria-hidden="true">
          <span className="eyebrow-sign sign-right block h-3 w-5 bg-highlight" />
        </span>
        {eyebrow}
      </p>
      <h2 className="reveal-heading text-balance text-[2rem] leading-[1.05] text-foreground sm:text-5xl md:text-[3.4rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
