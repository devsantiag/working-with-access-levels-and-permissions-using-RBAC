import { getInitials } from "@/utils/format";
import { cn } from "@/utils/cn";

type AvatarProps = {
  name: string;
  colorClassName?: string;
  size?: "sm" | "md" | "lg";
};

const sizeClasses = {
  sm: "size-8 text-[10px]",
  md: "size-9 text-xs",
  lg: "size-10 text-sm",
} as const;

export default function Avatar({
  colorClassName = "bg-indigo-100 text-indigo-700",
  name,
  size = "md",
}: AvatarProps) {
  return (
    <span
      aria-label={name}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold ring-2 ring-white",
        colorClassName,
        sizeClasses[size],
      )}
      role="img"
    >
      {getInitials(name)}
    </span>
  );
}
