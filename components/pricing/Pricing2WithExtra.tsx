import Link from "next/link";
import { CheckIcon } from "@heroicons/react/20/solid";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  catchphrase: string;
  description: string;
  tiers: {
    id: string;
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    link: {
      label: string;
      href: string;
    };
    featured?: boolean;
  }[];
  extra?: {
    heading: string;
    description: string;
    link: {
      label: string;
      href: string;
    };
  };
};

export function Pricing2WithExtra({
  heading,
  catchphrase,
  description,
  tiers,
  extra,
  className,
  ...props
}: Props) {
  return (
    <div className={`overflow-hidden ${className}`} {...props}>
      <div className="dark isolate pt-24 pb-96 text-center bg-background overflow-hidden sm:pt-32">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-base font-semibold text-primary">{heading}</h2>
          <p
            className="mt-2 text-5xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-6xl"
            dangerouslySetInnerHTML={{ __html: catchphrase }}
          />
        </div>
        <div className="relative mt-6">
          <p className="mx-auto max-w-2xl text-lg font-medium text-pretty text-muted-foreground sm:text-xl">
            {description}
          </p>
          <div className="absolute -top-10 left-1/2 -z-10 size-256 -translate-x-1/2 sm:-top-12 md:-top-20 lg:-top-12 xl:top-0 bg-[radial-gradient(closest-side,var(--color-secondary),var(--color-primary),transparent)] [mask:radial-gradient(closest-side,var(--color-background),transparent)]" />
        </div>
      </div>
      <div className="isolate flow-root text-primary-foreground pb-24 sm:pb-32">
        <div className="-mt-80">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto grid max-w-112 grid-cols-1 gap-8 lg:max-w-4xl lg:grid-cols-2">
              {tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="flex flex-col justify-between rounded-3xl text-foreground bg-card p-8 shadow-xl ring-1 ring-[oklab(21%_-.00316127_-.0338527/.1)] sm:p-10"
                >
                  <div>
                    <h3
                      id={tier.id}
                      className="text-base font-semibold text-primary"
                    >
                      {tier.name}
                    </h3>
                    <div className="mt-4 flex items-baseline gap-x-2">
                      <span className="text-5xl font-semibold tracking-tight text-foreground">
                        {tier.price}
                      </span>
                      <span className="text-base font-semibold text-muted-foreground">
                        /{tier.period}
                      </span>
                    </div>
                    <p className="mt-6 text-base text-muted-foreground">
                      {tier.description}
                    </p>
                    <ul className="mt-10 space-y-4 text-sm text-muted-foreground">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex gap-x-3">
                          <CheckIcon
                            aria-hidden="true"
                            className="h-6 w-5 flex-none text-primary"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={tier.link.href}
                    aria-describedby={tier.id}
                    className="mt-8 block rounded-md bg-primary px-3.5 py-2 text-center text-sm font-semibold text-primary-foreground shadow-sm"
                  >
                    {tier.link.label}
                  </Link>
                </div>
              ))}
              {extra && (
                <div className="flex flex-col items-start gap-x-8 gap-y-6 rounded-3xl p-8 ring-1 ring-ring sm:gap-y-10 sm:p-10 lg:col-span-2 lg:flex-row lg:items-center">
                  <div className="lg:min-w-0 lg:flex-1">
                    <h3 className="text-base font-semibold text-primary">
                      {extra.heading}
                    </h3>
                    <p className="mt-1 text-base text-muted-foreground">
                      {extra.description}
                    </p>
                  </div>
                  <Link
                    href={extra.link.href}
                    className="rounded-md px-3.5 py-2 text-sm font-semibold text-primary ring-1 ring-border ring-inset"
                  >
                    {extra.link.label} <span aria-hidden={true}>→</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
