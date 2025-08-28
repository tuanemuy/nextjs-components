import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"div"> & {
  heading?: string;
  catchphrase: string;
  overview: string;
  features: {
    name: string;
    description: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  }[];
  screenShot: string;
  reverse?: boolean;
};

export function FeatureWithScreenShotPanel({
  heading,
  catchphrase,
  overview,
  features,
  screenShot,
  reverse,
  className,
  ...props
}: Props) {
  return (
    <div className={`overflow-hidden ${className}`} {...props}>
      <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:grid-cols-2 lg:items-start">
        <div
          className={cn(
            "px-6 lg:px-0 lg:pt-4",
            !reverse ? "lg:pr-4" : "lg:pl-4",
          )}
        >
          <div className="mx-auto max-w-3xl lg:mx-0 lg:max-w-none">
            {heading && (
              <h2
                className="text-base font-semibold text-primary"
                dangerouslySetInnerHTML={{ __html: heading }}
              />
            )}
            <p
              className="mt-2 text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
              dangerouslySetInnerHTML={{ __html: catchphrase }}
            />
            <p className="mt-6 text-lg text-muted-foreground">{overview}</p>
            <dl className="mt-10 max-w-144 space-y-8 text-base text-muted-foreground lg:max-w-none">
              {features.map((feature) => (
                <div key={feature.name} className="relative pl-9">
                  <dt className="inline font-semibold text-foreground">
                    <feature.icon
                      aria-hidden="true"
                      className="absolute top-1 left-1 size-5 text-primary"
                    />
                    {feature.name}
                  </dt>{" "}
                  <dd className="inline">{feature.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div
          className={cn(
            "sm:px-6 lg:px-0",
            !reverse ? "order-first" : "order-last",
          )}
        >
          <div className="relative isolate overflow-hidden bg-primary px-6 pt-8 sm:mx-auto sm:max-w-3xl sm:rounded-3xl sm:pt-16 sm:pr-0 sm:pl-16 lg:mx-0 lg:max-w-none">
            <div
              aria-hidden={true}
              className="absolute -inset-y-px -left-3 -z-10 w-full origin-[0_100%] transform -skew-x-30 bg-secondary opacity-20 ring-1 ring-white ring-inset"
            />
            <div className="mx-auto max-w-3xl sm:mx-0 sm:max-w-none">
              <img
                alt="Product screenshot"
                src={screenShot}
                width="2432"
                height="1442"
                className="-mb-12 w-228 max-w-none [border-top-left-radius:0.75rem] bg-gray-800 top ring-white"
              />
            </div>
            <div
              aria-hidden={true}
              className="pointer-events-none absolute inset-0 ring-1 ring-[oklab(0%_none_none/.1)] ring-inset sm:rounded-3xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
