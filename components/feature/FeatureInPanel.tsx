import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"div"> & {
  catchphrase: string;
  overview: string;
  features: {
    name: string;
    description: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  }[];
  screenShot: string;
  color?: "card" | "reverse";
  reverse?: boolean;
};

export function FeatureInPanel({
  catchphrase,
  overview,
  features,
  screenShot,
  color = "card",
  reverse,
  className,
  ...props
}: Props) {
  return (
    <div className={cn(className, color === "reverse" && "dark")} {...props}>
      <div
        className={cn(
          "relative isolate shadow-md px-6 py-20 sm:rounded-3xl sm:px-10 sm:py-24 lg:py-24 xl:px-24",
          color === "card" && "bg-card border",
          color === "reverse" && "bg-background",
        )}
      >
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center lg:gap-y-0">
          <div className="lg:row-start-2">
            <h2
              className="text-3xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-4xl"
              dangerouslySetInnerHTML={{ __html: catchphrase }}
            />
            <p
              className="mt-6 text-lg text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: overview }}
            />
          </div>
          <div className="max-w-144 lg:row-start-3 lg:mt-10 lg:max-w-none lg:border-t lg:border-border lg:pt-10">
            <dl className="max-w-144 space-y-8 text-base text-muted-foreground lg:max-w-none">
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
          <div
            className={cn(
              "flex items-center lg:row-start-1 lg:row-span-4 overflow-visible",
              !reverse
                ? "lg:col-start-2 justify-start"
                : "lg:col-start-1 justify-end lg:pr-8",
            )}
          >
            <img
              alt="Product screenshot"
              src={screenShot}
              width="2432"
              height="1442"
              className={cn(
                "relative -z-20 max-w-144 rounded-xl shadow-[0_20px_25px_-5px_var(--tw-shadow-color, #0000001a),0_8px_10px_-6px_var(--tw-shadow-color,#0000001a)] ring-1 ring-[oklab(100%_0_5.96046e-8/.1)] lg:w-256 lg:max-w-none",
              )}
            />
          </div>
        </div>
        <div
          aria-hidden={true}
          className="pointer-events-none absolute top-1/2 left-12 -z-10 -translate-y-1/2 transform blur-3xl lg:top-auto lg:-bottom-48 lg:translate-y-0 lg:transform"
        >
          <div
            className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-r from-accent to-primary opacity-25"
            style={{
              clipPath:
                "polygon(74.1% 44.1%,100% 61.6%,97.5% 26.9%,85.5% 0.1%,80.7% 2%,72.5% 32.5%,60.2% 62.4%,52.4% 68.1%,47.5% 58.3%,45.2% 34.5%,27.5% 76.7%,0.1% 64.9%,17.9% 100%,27.6% 76.8%,76.1% 97.7%,74.1% 44.1%\n                      )",
            }}
          />
        </div>
      </div>
    </div>
  );
}
