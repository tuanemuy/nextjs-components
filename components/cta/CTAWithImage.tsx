import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  subHeading?: string;
  description: string;
  link: {
    label: string;
    href: string;
  };
  image: string;
};

export function CTAWithImage({
  heading,
  subHeading,
  description,
  link,
  image,
  className = "",
  ...props
}: Props) {
  return (
    <div className={`relative ${className}`} {...props}>
      <div className="relative h-80 overflow-hidden bg-primary md:absolute md:left-0 md:h-full md:w-[33.3333%] lg:w-1/2">
        <img src={image} alt={heading} className="size-full object-cover" />
      </div>
      <div className="relative mx-auto max-w-7xl py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="pr-6 pl-6 md:ml-auto md:w-[66.6667%] md:pl-16 lg:w-1/2 lg:pr-0 lg:pl-24 xl:pl-32">
          {subHeading && (
            <p
              className="text-base font-semibold text-primary"
              dangerouslySetInnerHTML={{ __html: subHeading }}
            />
          )}
          <h2
            className="mt-2 text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p className="mt-6 text-base text-muted-foreground">{description}</p>
          <div className="mt-8">
            <Link
              href={link.href}
              className="inline-flex rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              {link.label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
