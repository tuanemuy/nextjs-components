import Link from "next/link";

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
  align?: "left" | "center";
  gradient?: boolean;
};

export function CTA({
  heading,
  description,
  mainLink,
  subLink,
  align = "left",
  gradient = false,
  className,
  ...props
}: Props) {
  return (
    <div className={`relative isolate overflow-hidden ${className}`} {...props}>
      <h2
        className={`${align === "center" && "mx-auto text-center"} max-w-2xl text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl`}
        dangerouslySetInnerHTML={{ __html: heading }}
      />
      <p
        className={`${align === "center" && "mx-auto text-center"} mt-6 max-w-144 text-lg text-pretty text-muted-foreground`}
      >
        {description}
      </p>
      <div
        className={`mt-10 flex items-center ${align === "center" && "justify-center"} gap-x-6`}
      >
        <Link
          href={mainLink.href}
          className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm"
        >
          {mainLink.label}
        </Link>
        {subLink && (
          <Link
            href={subLink.href}
            className="text-sm font-semibold text-foreground"
          >
            {subLink.label} <span aria-hidden={true}>→</span>
          </Link>
        )}
      </div>
      {gradient && (
        <div className="absolute top-1/2 left-1/2 -z-10 size-256 -translate-y-1/2 sm:left-full sm:-ml-80 lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 lg:translate-y-0 bg-[radial-gradient(closest-side,var(--color-secondary),var(--color-primary),transparent)] [mask:radial-gradient(closest-side,white,transparent)]" />
      )}
    </div>
  );
}
