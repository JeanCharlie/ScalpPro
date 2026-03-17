import { type ReactNode } from "react";

type ContainerSize = "wide" | "medium" | "narrow";

interface ContainerProps {
  children:  ReactNode;
  className?: string;
  /** wide = 1200px (default) · medium = 900px · narrow = 720px */
  size?:     ContainerSize;
}

const sizeClass: Record<ContainerSize, string> = {
  wide:   "max-w-[1200px]",
  medium: "max-w-[900px]",
  narrow: "max-w-[720px]",
};

export default function Container({ children, className = "", size = "wide" }: ContainerProps) {
  return (
    <div className={`${sizeClass[size]} mx-auto w-full px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
