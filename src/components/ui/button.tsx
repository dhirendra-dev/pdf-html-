import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-base font-semibold transition-colors duration-200 disabled:opacity-50",
  {
    variants: {
      variant: {
        pen: "bg-pen text-paper hover:bg-ink",
        line: "border border-line bg-sheet text-ink hover:border-ink",
        ghost: "bg-transparent text-ink hover:bg-paper-deep",
      },
      size: {
        md: "px-4",
        icon: "size-11 px-0",
      },
    },
    defaultVariants: { variant: "pen", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  type = "button",
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      type={asChild ? undefined : type}
      {...props}
    />
  );
}
