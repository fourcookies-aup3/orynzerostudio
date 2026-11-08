import localFounder from "@/assets/Finn.jpeg";
import { cn } from "@/lib/utils";

interface FounderImageProps {
  alt?: string;
  className?: string;
}

export function FounderImage({
  alt = "Finn Ryf — Founder of ORYN ZERO",
  className = "",
}: FounderImageProps) {
  return (
    <img
      src={localFounder}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      className={cn(
        "h-full w-full object-cover grayscale transition-all duration-500 ease-out hover:grayscale-0 group-hover:grayscale-0 hover:scale-[1.02] group-hover:scale-[1.02]",
        className,
      )}
    />
  );
}
