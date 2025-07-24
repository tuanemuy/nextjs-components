type Props = React.ComponentProps<"div"> & {
  heading: string;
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

export function FeatureWithScreenShot({
  heading,
  catchphrase,
  overview,
  features,
  screenShot,
  reverse = false,
  className,
  ...props
}: Props) {
  return (
    <div className={`overflow-hidden ${className}`} {...props}>
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
        {reverse && (
          <img
            alt="Product screenshot"
            src={screenShot}
            width={2432}
            height={1442}
            className="justify-self-end w-3xl max-w-none rounded-xl shadow-xl ring-1 ring-white/10 sm:w-228 md:-mr-4 lg:-mr-0"
          />
        )}
        <div className={`lg:pt-4 ${reverse ? "lg:pl-8" : "lg:pr-8"}`}>
          <div className="lg:max-w-lg">
            <h2
              className="text-base font-semibold break-keep wrap-anywhere text-primary"
              dangerouslySetInnerHTML={{ __html: heading }}
            />
            <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-foreground sm:text-5xl">
              {catchphrase}
            </p>
            <p className="mt-6 text-lg/8 text-muted-foreground">{overview}</p>
            <dl className="mt-10 max-w-xl space-y-8 text-base/7 text-muted-foreground lg:max-w-none">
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
        {!reverse && (
          <img
            alt="Product screenshot"
            src={screenShot}
            width={2432}
            height={1442}
            className="w-3xl max-w-none rounded-xl shadow-xl ring-1 ring-white/10 sm:w-228 md:-ml-4 lg:-ml-0"
          />
        )}
      </div>
    </div>
  );
}
