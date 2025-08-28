import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  tiers: {
    id: string;
    name: string;
    price: string;
    unit: string;
    period: string;
    description: string;
    features: string[];
    link: {
      label: string;
      href: string;
    };
    featured?: boolean;
  }[];
  logos?: {
    src: string;
    alt: string;
  }[];
  align?: "left" | "center";
};

export function Pricing3WithLogos({
  heading,
  description,
  tiers,
  logos,
  align = "left",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div
        className={`${align === "center" ? "mx-auto lg:text-center" : "mx-right"} max-w-4xl px-6 lg:max-w-7xl lg:px-8`}
      >
        <h1
          className="text-5xl font-semibold tracking-tight break-keep wrap-anywhere text-muted-foreground sm:text-6xl"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <p
          className={`mt-6 max-w-3xl text-lg font-medium text-pretty text-muted-foreground ${align === "center" && "mx-auto"} sm:text-xl`}
        >
          {description}
        </p>
      </div>
      <div className="relative pt-16 sm:pt-24">
        <div className="dark absolute inset-x-0 top-48 bottom-0 bg-[radial-gradient(circle,var(--foreground),var(--secondary),var(--background)_70%)] lg:bg-[radial-gradient(circle_at_50%_150%,var(--foreground),var(--secondary),var(--background)_70%)]" />
        <div className="relative mx-auto max-w-3xl px-6 lg:max-w-7xl lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="-m-2 grid grid-cols-1 rounded-[2rem] shadow-md ring-1 ring-border lg:mx-auto lg:w-full lg:max-w-112"
              >
                <div className="grid grid-cols-1 rounded-[2rem] p-2 shadow-md">
                  <div className="rounded-3xl p-10 pb-9 bg-card shadow-2xl ring-1 ring-border">
                    <h2 className="text-sm font-semibold text-primary">
                      {tier.name}
                    </h2>
                    <p className="mt-2 text-sm text-pretty text-muted-foreground">
                      {tier.description}
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                      <div className="text-5xl font-semibold text-muted-foreground">
                        {tier.price}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p>{tier.unit}</p>
                        <p>/{tier.period}</p>
                      </div>
                    </div>
                    <div className="mt-8">
                      <Link
                        href={tier.link.href}
                        aria-label={tier.link.label}
                        className="inline-block rounded-md bg-primary px-3.5 py-2 text-center text-sm font-semibold text-primary-foreground shadow-sm"
                      >
                        {tier.link.label}
                      </Link>
                    </div>
                    <div className="mt-8">
                      <ul className="space-y-3">
                        {tier.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-4 text-sm text-muted-foreground"
                          >
                            <span className="inline-flex h-6 items-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 16 16"
                                fill="currentColor"
                                aria-hidden={true}
                                data-slot="icon"
                                className="w-4 fill-muted-foreground"
                              >
                                <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
                              </svg>
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between flex-wrap py-16 opacity-60 sm:mx-auto sm:justify-evenly sm:gap-x-4 sm:gap-y-4 sm:py-24">
            {logos?.map((logo) => (
              <img
                key={logo.src}
                alt={logo.alt}
                src={logo.src}
                className="shrink-0 h-9 sm:mx-auto sm:h-8 lg:h-12"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
