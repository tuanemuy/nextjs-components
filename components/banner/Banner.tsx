"use client";

import { useState } from "react";
import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  text: React.ReactNode;
  href: string;
  align?: "left" | "center";
  color?: "primary" | "dark" | "glow";
  position?: "top" | "bottom" | "float";
};

export function Banner({
  text,
  href,
  align = "center",
  color = "glow",
  position = "top",
  className = "",
  ...props
}: Props) {
  const [dismissed, setDismissed] = useState(false);

  return (
    <div
      className={`${position === "bottom" && "fixed bottom-0"} ${position === "float" && "fixed bottom-0"} ${position === "float" && "fixed sm:px-6 sm:pb-5 lg:px-8"} ${dismissed ? "hidden" : "block"} w-full ${className}`}
      {...props}
    >
      <div
        className={`relative isolate flex items-center w-full gap-x-6 px-6 py-2.5 sm:px-3.5 overflow-hidden ${color === "primary" && "bg-primary"} ${color === "dark" && "bg-gray-900"} ${color === "glow" && "bg-gray-50"} ${position === "float" && "sm:rounded-xl"}`}
      >
        {color === "glow" && (
          <>
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-[max(-7rem,calc(50%-52rem))] -z-10 -translate-y-1/2 transform-gpu blur-2xl"
            >
              <div
                style={{
                  clipPath:
                    "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
                }}
                className="aspect-577/310 w-144.25 bg-linear-to-r from-background to-primary opacity-30"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-[max(45rem,calc(50%+8rem))] -z-10 -translate-y-1/2 transform-gpu blur-2xl"
            >
              <div
                style={{
                  clipPath:
                    "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
                }}
                className="aspect-577/310 w-144.25 bg-linear-to-r from-background to-primary opacity-30"
              />
            </div>
          </>
        )}
        {align === "center" && <span className="flex-1" />}
        <p
          className={`text-sm ${color === "glow" ? "text-foreground" : "text-primary-foreground"}`}
        >
          <Link href={href}>{text}</Link>
        </p>
        <div className="flex flex-1 justify-end">
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="-m-3 p-3 focus-visible:outline-offset-[calc(4px * -1)]"
          >
            <span className="sr-only">Dismiss</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden={true}
              data-slot="icon"
              className={`w-5 ${color === "glow" ? "text-foreground" : "text-primary-foreground"}`}
            >
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
