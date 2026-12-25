import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type ContainerProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function Container<T extends ElementType = "div">({
  as,
  children,
  className = "",
  ...rest
}: ContainerProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component className={`mx-auto w-full max-w-[1200px] px-4 sm:px-8 ${className}`} {...rest}>
      {children}
    </Component>
  );
}
