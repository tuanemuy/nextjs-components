type Props = React.ComponentProps<"div"> & {
  main: string;
  sub?: string;
  overview: string;
  align?: "left" | "center" | "right";
};

export function Heading({
  main,
  sub,
  overview,
  align = "left",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div
        className={`mx-auto max-w-3xl ${align === "left" && "lg:mx-0"} ${align === "center" && "text-center"} ${align === "right" && "lg:mr-0 text-right"}`}
      >
        {sub && <p className="text-base font-semibold text-primary">{sub}</p>}
        <h2
          className="mt-2 text-5xl font-semibold tracking-tight text-foreground break-keep wrap-anywhere sm:text-7xl"
          dangerouslySetInnerHTML={{ __html: main }}
        />
        <p className="mt-8 text-lg font-medium text-pretty text-muted-foreground sm:text-xl">
          {overview}
        </p>
      </div>
    </div>
  );
}
