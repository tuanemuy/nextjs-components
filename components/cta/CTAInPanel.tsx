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
};

export function CTAInPanel({
  heading,
  description,
  mainLink,
  subLink,
  align = "left",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="dark">
        <div className="relative isolate overflow-hidden bg-card px-6 py-24 text-center border shadow-2xl sm:rounded-3xl sm:px-16">
          <h2
            className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p className="mx-auto mt-6 max-w-144 text-lg text-pretty text-muted-foreground">
            {description}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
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
          <div className="absolute top-1/2 left-1/2 -z-10 size-256 -translate-y-1/2 sm:left-full sm:-ml-80 lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 lg:translate-y-0 bg-[radial-gradient(closest-side,var(--color-secondary),var(--color-primary),transparent)] [mask:radial-gradient(closest-side,white,transparent)]" />
        </div>
      </div>
    </div>
  );
}
