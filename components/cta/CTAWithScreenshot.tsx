import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  mainLink: {
    label: string;
    href: string;
  };
  subLink?: {
    label: string;
    href: string;
  };
  screenshot: string;
  color?: "card" | "reverse";
};

export function CTAWithScreenshot({
  heading,
  description,
  mainLink,
  subLink,
  screenshot,
  color = "card",
  className,
  ...props
}: Props) {
  return (
    <div className={cn(className, color === "reverse" && "dark")} {...props}>
      <div
        className={cn(
          "relative isolate overflow-hidden px-6 pt-16 shadow-2xl sm:rounded-3xl sm:px-16 md:pt-24 lg:flex lg:gap-x-20 lg:px-24 lg:pt-0",
          color === "card" && "bg-card border",
          color === "reverse" && "bg-background",
        )}
      >
        <div className="absolute top-1/2 left-1/2 -z-10 size-256 -translate-y-1/2 sm:left-full sm:-ml-80 lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 lg:translate-y-0 bg-[radial-gradient(closest-side,var(--color-secondary),var(--color-primary),transparent)] [mask:radial-gradient(closest-side,white,transparent)]" />
        <div className="mx-auto max-w-md text-center lg:mx-0 lg:flex-auto lg:py-32 lg:text-left">
          <h2
            className="text-3xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-4xl"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p className="mt-6 text-lg/8 text-pretty text-muted-foreground">
            {description}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6 lg:justify-start">
            <Link
              href={mainLink.href}
              className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs"
            >
              {mainLink.label}
            </Link>
            {subLink && (
              <Link
                href={subLink.href}
                className="text-sm/6 font-semibold text-foreground"
              >
                {subLink.label || "Learn more"}{" "}
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
        <div className="relative mt-16 h-80 lg:mt-8">
          <img
            alt="App screenshot"
            src={screenshot}
            width={1824}
            height={1080}
            className="absolute top-0 left-0 w-228 max-w-none rounded-md bg-white/5 ring-1 ring-border"
          />
        </div>
      </div>
    </div>
  );
}
