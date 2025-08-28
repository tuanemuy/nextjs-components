import { useState } from "react";

import Link from "next/link";

type Tier = {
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
};

type Props = React.ComponentProps<"div"> & {
  heading: string;
  catchphrase: string;
  description: string;
  tiers: {
    monthly: Tier[];
    annually: Tier[];
  };
  emphasize?: boolean;
};

export function Pricing3WithToggle({
  heading,
  catchphrase,
  description,
  tiers,
  emphasize = false,
  className = "",
  ...props
}: Props) {
  const [frequency, setFrequency] = useState<"monthly" | "annually">("monthly");

  return (
    <div className={className} {...props}>
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-base font-semibold text-primary">{heading}</h2>
        <p
          className="mt-2 text-5xl font-semibold tracking-tight text-foreground break-keep wrap-anywhere sm:text-6xl"
          dangerouslySetInnerHTML={{ __html: catchphrase }}
        />
      </div>
      <p className="mx-auto mt-6 max-w-3xl text-center text-lg font-medium text-pretty text-muted-foreground sm:text-xl">
        {description}
      </p>
      <div className="mt-16 flex justify-center">
        <fieldset aria-label="Payment frequency">
          <div className="grid grid-cols-2 gap-x-1 rounded-full p-1 text-center text-xs font-semibold ring-1 ring-border ring-inset">
            <label
              className={`relative rounded-full px-2.5 py-1 ${frequency === "monthly" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              <input
                name="frequency"
                type="radio"
                className="absolute inset-0 appearance-none rounded-full"
                value="monthly"
                checked={frequency === "monthly"}
                onChange={(e) =>
                  setFrequency(e.target.checked ? "monthly" : "annually")
                }
              />
              Monthly
            </label>
            <label
              className={`relative rounded-full px-2.5 py-1 ${frequency === "annually" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              <input
                name="frequency"
                type="radio"
                className="absolute inset-0 appearance-none rounded-full"
                value="annually"
                checked={frequency === "annually"}
                onChange={(e) =>
                  setFrequency(e.target.checked ? "annually" : "monthly")
                }
              />
              Annually
            </label>
          </div>
        </fieldset>
      </div>
      <div className="isolate mx-auto mt-10 grid max-w-112 grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
        {tiers[frequency]?.map((tier) => (
          <div
            key={tier.id}
            className={`${tier.featured && emphasize && "dark"} rounded-3xl p-8 ring-1 ring-border ${tier.featured ? "bg-card ring-ring" : "ring-border"} xl:p-10`}
          >
            <div className="flex items-center justify-between gap-x-4">
              <h3
                id={tier.id}
                className={`text-lg font-semibold text-foreground ${tier.featured ? "text-primary" : "text-foreground"}`}
              >
                {tier.name}
              </h3>
              {tier.featured && (
                <p className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-primary">
                  Most popular
                </p>
              )}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              {tier.description}
            </p>
            <p className="mt-6 flex items-baseline gap-x-1 tjj">
              <span className="text-4xl font-semibold tracking-tight text-foreground">
                {tier.price}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                /{tier.period}
              </span>
            </p>
            <Link
              href={tier.link.href}
              aria-describedby={tier.link.label}
              className={`mt-6 block w-full rounded-md px-3 py-2 text-center text-sm font-semibold shadow-sm ${tier.featured ? "bg-primary text-primary-foreground" : "text-primary ring-1 ring-primary"}`}
            >
              {tier.link.label}
            </Link>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground xl:mt-10">
              {tier.features.map((feature) => (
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
        ))}
      </div>
    </div>
  );
}
