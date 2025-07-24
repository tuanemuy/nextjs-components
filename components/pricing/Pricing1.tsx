import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  catchphrase: string;
  description: string;
  pricing: {
    name: string;
    price: string;
    description: string;
    features: string[];
    leading?: string;
    trailing?: string;
    link: {
      label: string;
      href: string;
    };
    note?: string;
  };
  align?: "center" | "left";
};

export function Pricing1({
  heading,
  catchphrase,
  description,
  pricing,
  align = "center",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div
        className={`${align === "center" ? "mx-auto sm:text-center" : "mr-auto"} max-w-4xl`}
      >
        <h2
          className="text-5xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-6xl"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <p
          className={`${align === "center" && "mx-auto"} mt-6 max-w-2xl text-lg font-medium text-pretty text-muted-foreground sm:text-xl`}
        >
          {description}
        </p>
      </div>
      <div className="mx-auto mt-16 max-w-2xl rounded-3xl ring-1 ring-border sm:mt-20 lg:mx-0 lg:flex lg:max-w-none">
        <div className="p-8 sm:p-10 lg:flex-[auto]">
          <h3 className="text-3xl font-semibold tracking-tight text-foreground">
            {pricing.name}
          </h3>
          <p className="mt-6 text-base text-muted-foreground">
            {pricing.description}
          </p>
          <div className="mt-10 flex items-center gap-x-4">
            <h4 className="flex-none text-sm font-semibold text-primary">
              What’s included
            </h4>
            <div className="h-px flex-auto bg-border" />
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-4 text-sm text-muted-foreground sm:grid-cols-2 sm:gap-6">
            {pricing.features.map((feature) => (
              <li key={feature} className="flex gap-x-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden={true}
                  data-slot="icon"
                  className="h-6 w-5 flex-none text-primary"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                    clipRule="evenodd"
                  />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-112 lg:shrink-0">
          <div className="rounded-2xl bg-muted py-10 text-center ring-1 ring-border ring-inset lg:flex lg:flex-col lg:justify-center lg:py-16">
            <div className="mx-auto max-w-80 px-8">
              {pricing.leading && (
                <p className="text-base font-semibold text-muted-foreground">
                  {pricing.leading}
                </p>
              )}
              <p className="mt-6 flex items-baseline justify-center gap-x-2">
                <span className="text-5xl font-semibold tracking-tight text-foreground">
                  {pricing.price}
                </span>
                {pricing.trailing && (
                  <span className="text-sm font-semibold tracking-wide text-muted-foreground">
                    {pricing.trailing}
                  </span>
                )}
              </p>
              <Link
                href={pricing.link.href}
                className="mt-10 block w-full rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground shadow-sm "
              >
                {pricing.link.label}
              </Link>
              {pricing.note && (
                <p className="mt-6 text-xs text-muted-foreground">
                  {pricing.note}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
