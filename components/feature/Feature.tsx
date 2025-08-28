import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  catchphrase: string;
  overview: string;
  features: {
    name: string;
    description: string;
    icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    link?: {
      label: string;
      href: string;
    };
  }[];
  inlinedFeature?: boolean;
  screenShot?: string;
  align?: "left" | "center";
  columns?: number;
  iconSize?: "md" | "lg";
};

export function Feature({
  heading,
  catchphrase,
  overview,
  features,
  inlinedFeature = false,
  screenShot,
  align = "center",
  columns = 3,
  iconSize = "md",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div
        className={`${align === "center" ? "mx-auto" : "mr-auto"} max-w-3xl ${align === "center" && "sm:text-center"}`}
      >
        <h2
          className="text-base font-semibold break-keep wrap-anywhere text-primary"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <p
          className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-foreground break-keep wrap-anywhere sm:text-5xl"
          dangerouslySetInnerHTML={{ __html: catchphrase }}
        />
        <p className="mt-6 text-lg text-muted-foreground">{overview}</p>
      </div>
      {screenShot && (
        <div className="relative overflow-hidden pt-16">
          <img
            alt="App screenshot"
            src={screenShot}
            width="2432"
            height="1442"
            className="mb-[-12%] rounded-xl shadow-2xl ring-1 ring-[oklab(100%_0_5.96046e-8/.1)]"
          />
          <div aria-hidden={true} className="relative">
            <div className="absolute -inset-x-20 bottom-0 bg-gradient-to-t from-background pt-[7%]" />
          </div>
        </div>
      )}
      <div className="mt-16 sm:mt-20 md:mt-24">
        <dl
          className={`mx-auto grid max-w-3xl grid-cols-1 gap-x-6 gap-y-10 text-base text-muted-foreground sm:grid-cols-2 lg:mx-0 lg:max-w-none ${columns === 3 && "lg:grid-cols-3"} lg:gap-x-8 lg:gap-y-16`}
        >
          {features.map((feature) => (
            <div
              key={feature.name}
              className={`relative ${inlinedFeature && iconSize === "md" && "pl-9"} ${inlinedFeature && iconSize === "lg" && "pl-14"}`}
            >
              <dt
                className={`text-foreground ${inlinedFeature ? "inline font-semibold" : "flex items-center gap-x-3 text-base font-semibold"} ${iconSize === "lg" && "block!"}`}
              >
                {feature.icon && iconSize === "md" && (
                  <feature.icon
                    aria-hidden="true"
                    className={`w-5 text-primary ${inlinedFeature ? "absolute top-1 left-1" : "flex-none"}`}
                  />
                )}
                {feature.icon && iconSize === "lg" && (
                  <div
                    className={`flex items-center justify-center size-10 rounded-lg bg-primary ${inlinedFeature ? "absolute top-0 left-0" : "flex-none"} ${iconSize === "lg" && "mb-6"}`}
                  >
                    <feature.icon
                      aria-hidden="true"
                      className="size-6 text-primary-foreground"
                    />
                  </div>
                )}
                <span className={iconSize === "md" ? "text-lg" : "text-xl"}>
                  {feature.name}
                </span>
              </dt>
              {inlinedFeature && " "}
              <dd
                className={`${inlinedFeature && "inline"} ${iconSize === "md" ? "mt-4" : "mt-2"}`}
              >
                <p>{feature.description}</p>
                {feature.link && (
                  <p className="mt-6">
                    <Link
                      href={feature.link.href}
                      className="text-sm font-semibold text-primary"
                    >
                      {feature.link.label} <span aria-hidden={true}>→</span>
                    </Link>
                  </p>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
