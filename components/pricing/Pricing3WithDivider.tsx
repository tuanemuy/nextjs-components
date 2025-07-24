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

export function Pricing3WithDivider({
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
      <div className="mx-auto max-w-4xl sm:text-center">
        <h2 className="text-base font-semibold text-primary">{heading}</h2>
        <p
          className="mt-2 text-5xl font-semibold tracking-tight text-pretty text-foreground break-keep wrap-anywhere sm:text-6xl"
          dangerouslySetInnerHTML={{ __html: catchphrase }}
        />
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-lg font-medium text-pretty text-muted-foreground sm:text-center sm:text-xl">
        {description}
      </p>
      <div className="mt-20 flow-root">
        <div className="isolate -mt-16 grid max-w-96 grid-cols-1 gap-y-16 sm:mx-auto lg:-mx-8 lg:mt-0 lg:max-w-none lg:grid-cols-3 rwz rxa xl:-mx-4">
          <div className="pt-16 lg:px-8 lg:pt-0 xl:px-14">
            <h3
              id={tiers[0].id}
              className="text-base font-semibold text-foreground"
            >
              {tiers[0].name}
            </h3>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-5xl font-semibold tracking-tight text-foreground">
                {tiers[0].price}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                /{tiers[0].period}
              </span>
            </p>
            <Link
              href={tiers[0].link.href}
              aria-describedby={tiers[0].id}
              className="mt-10 block rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground shadow-sm "
            >
              {tiers[0].link.label}
            </Link>
            <p className="mt-10 text-sm font-semibold text-foreground">
              {tiers[0].description}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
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
                      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-16 lg:px-8 lg:pt-0 xl:px-14 lg:border-l">
            <h3
              id="tier-essential"
              className="text-base font-semibold text-foreground"
            >
              {tiers[1].name}
            </h3>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-5xl font-semibold tracking-tight text-foreground">
                {tiers[1].price}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                /{tiers[1].period}
              </span>
            </p>
            <Link
              href={tiers[1].link.href}
              aria-describedby={tiers[1].id}
              className="mt-10 block rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground shadow-sm"
            >
              {tiers[1].link.label}
            </Link>
            <p className="mt-10 text-sm font-semibold text-foreground">
              {tiers[1].description}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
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
                      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-16 lg:px-8 lg:pt-0 xl:px-14 lg:border-l">
            <h3
              id="tier-growth"
              className="text-base font-semibold text-foreground"
            >
              {tiers[2].name}
            </h3>
            <p className="mt-6 flex items-baseline gap-x-1">
              <span className="text-5xl font-semibold tracking-tight text-foreground">
                {tiers[2].price}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                /{tiers[2].period}
              </span>
            </p>
            <Link
              href={tiers[2].link.href}
              aria-describedby={tiers[2].id}
              className="mt-10 block rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground shadow-sm"
            >
              {tiers[2].link.label}
            </Link>
            <p className="mt-10 text-sm font-semibold text-foreground">
              {tiers[2].description}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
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
                      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
