import { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type CardProps<C extends ElementType = "div"> = {
  children: ReactNode;
  className?: string;
  as?: C;
} & ComponentPropsWithoutRef<C>;

export function Card<C extends ElementType = "div">({
  children,
  className = "",
  as,
  ...props
}: CardProps<C>) {
  const Component = as || "div";

  return (
    <Component
      className={`rounded-[2rem] border border-border bg-card p-6 text-text shadow-card transition duration-300 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
