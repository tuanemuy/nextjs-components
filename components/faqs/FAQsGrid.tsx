type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  faqs: {
    q: string;
    a: string;
  }[];
  align?: "left" | "center";
};

export function FAQsGrid({
  heading,
  description,
  faqs,
  align = "left",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className={align === "center" ? "mx-auto text-center" : "mr-auto"}>
        <h2
          className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <p
          className={`${align === "center" && "mx-auto"} mt-6 max-w-2xl text-base text-muted-foreground`}
        >
          {description}
        </p>
      </div>
      <div className="mt-20">
        <dl className="space-y-16 sm:grid sm:grid-cols-2 jnt sm:gap-x-6 sm:gap-y-16 lg:grid-cols-3 lg:gap-x-10">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <dt className="text-base font-semibold text-foreground">
                {faq.q}
              </dt>
              <dd className="mt-2 text-base text-muted-foreground">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
