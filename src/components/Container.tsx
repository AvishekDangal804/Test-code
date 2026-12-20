import { ReactNode } from "react";

/** The single source of max-width and side gutters for the whole site. */
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-content px-5 sm:px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}
