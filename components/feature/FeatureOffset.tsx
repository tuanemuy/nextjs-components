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
  iconSize?: "md" | "lg";
};

export function FeatureOffset({
  heading,
  catchphrase,
  overview,
  features,
  inlinedFeature = false,
  screenShot,
  iconSize = "lg",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-5">
        <div className="col-span-2">
          <h2
            className="text-base font-semibold break-keep wrap-anywhere text-primary"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p
            className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-foreground break-keep wrap-anywhere sm:text-5xl"
            dangerouslySetInnerHTML={{ __html: catchphrase }}
          />
          <p className="mt-6 text-lg/8 text-muted-foreground">{overview}</p>
        </div>
        <dl className="col-span-3 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2">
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
                {feature.name}
              </dt>
              {inlinedFeature && " "}
              <dd
                className={`${inlinedFeature && "inline"} ${iconSize === "md" && "mt-4"}`}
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
