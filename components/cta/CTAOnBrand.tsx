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

export function CTAOnBrand({
  heading,
  description,
  mainLink,
  subLink,
  align = "left",
  className,
  ...props
}: Props) {
  return (
    <div
      className={`relative isolate bg-primary overflow-hidden ${className}`}
      {...props}
    >
      <h2
        className={`${align === "center" && "mx-auto text-center"} max-w-2xl text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-primary-foreground sm:text-5xl`}
        dangerouslySetInnerHTML={{ __html: heading }}
      />
      <p
        className={`${align === "center" && "mx-auto text-center"} mt-6 max-w-144 text-lg text-pretty text-primary-foreground`}
      >
        {description}
      </p>
      <div
        className={`mt-10 flex items-center ${align === "center" && "justify-center"} gap-x-6`}
      >
        <Link
          href={mainLink.href}
          className="rounded-md bg-primary-foreground px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm"
        >
          {mainLink.label}
        </Link>
        {subLink && (
          <Link
            href={subLink.href}
            className="text-sm font-semibold text-primary-foreground"
          >
            {subLink.label} <span aria-hidden={true}>→</span>
          </Link>
        )}
      </div>
    </div>
  );
}
