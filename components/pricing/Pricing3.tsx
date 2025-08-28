import Link from "next/link";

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
  emphasize?: boolean;
};

export function Pricing3({
  heading,
  catchphrase,
  description,
  tiers,
  emphasize = false,
  className = "",
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-base font-semibold text-primary">{heading}</h2>
        <p
          className="mt-2 text-5xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-6xl"
          dangerouslySetInnerHTML={{ __html: catchphrase }}
        />
      </div>
      <p className="mx-auto mt-6 max-w-3xl text-center text-lg font-medium text-pretty text-muted-foreground sm:text-xl">
        {description}
      </p>
      <div className="isolate mx-auto mt-16 grid max-w-112 grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
        <div className="lg:mt-8 lg:rounded-r-[0] flex flex-col justify-between rounded-3xl text-white bg-card p-8 ring-1 ring-border xl:p-10">
          <div>
            <div className="flex items-center justify-between gap-x-4">
              <h3
                id="tier-freelancer"
                className="text-foreground text-lg font-semibold"
              >
                {tiers[0].name}
              </h3>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              {tiers[0].description}
            </p>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-4xl font-semibold tracking-tight text-foreground">
                {tiers[0].price}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                /{tiers[0].period}
              </span>
            </p>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {tiers[0].features.map((feature) => (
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
                  5 products
                </li>
              ))}
            </ul>
          </div>
          <Link
            href={tiers[0].link.href}
            aria-describedby={tiers[0].id}
            className="text-primary ring-1 ring-border ring-inset mt-8 block rounded-md px-3 py-2 text-center text-sm font-semibold"
          >
            {tiers[0].link.label}
          </Link>
        </div>
        <div className="lg:z-10 lg:rounded-b-[0] flex flex-col justify-between rounded-3xl text-foreground bg-card p-8 ring-1 ring-border xl:p-10">
          <div>
            <div className="flex items-center justify-between gap-x-4">
              <h3
                id="tier-startup"
                className="text-primary text-lg font-semibold"
              >
                {tiers[1].name}
              </h3>
              <p className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-primary">
                Most popular
              </p>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              {tiers[1].description}
            </p>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-4xl font-semibold tracking-tight text-foreground">
                {tiers[1].price}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                /{tiers[1].period}
              </span>
            </p>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {tiers[1].features.map((feature) => (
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
          <Link
            href={tiers[1].link.href}
            aria-describedby={tiers[1].id}
            className="bg-primary text-primary-foreground shadow-sm mt-8 block rounded-md px-3 py-2 text-center text-sm font-semibold"
          >
            {tiers[1].link.label}
          </Link>
        </div>
        <div className="lg:mt-8 lg:rounded-l-[0] flex flex-col justify-between rounded-3xl text-foreground bg-card p-8 ring-1 ring-border xl:p-10">
          <div>
            <div className="flex items-center justify-between gap-x-4">
              <h3
                id="tier-enterprise"
                className="text-foreground text-lg font-semibold"
              >
                {tiers[2].name}
              </h3>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              {tiers[2].description}
            </p>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-4xl font-semibold tracking-tight text-foreground">
                {tiers[2].price}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                /{tiers[2].period}
              </span>
            </p>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {tiers[2].features.map((feature) => (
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
          <Link
            href={tiers[2].link.href}
            aria-describedby={tiers[2].id}
            className="text-primary ring-1 ring-border ring-inset mt-8 block rounded-md px-3 py-2 text-center text-sm font-semibold"
          >
            {tiers[2].link.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
