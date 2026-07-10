import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  markClassName?: string;
};

const logoSrc = "/images/logo.png";

export function Logo({ className, markClassName }: LogoProps) {
  return (
    <a
      href="/#home"
      aria-label="PRove IT Catalysts home"
      className={cn("inline-flex items-center", className)}
    >
      <span
        className={cn(
          "relative block h-12 w-40 sm:h-14 sm:w-48",
          markClassName
        )}
      >
        <Image
          src={logoSrc}
          alt="/images/logo.png"
          fill
          priority
          sizes="(min-width: 640px) 12rem, 10rem"
          className="object-contain object-left"
        />
      </span>
    </a>
  );
}
