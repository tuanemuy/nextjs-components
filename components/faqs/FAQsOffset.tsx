type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  faqs: {
    q: string;
    a: string;
  }[];
};

export function FAQsOffset({
  heading,
  description,
  faqs,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2
            className="text-3xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-4xl"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p className="mt-4 text-base text-pretty text-muted-foreground">
            {description}
          </p>
        </div>
        <div className="mt-10 lg:col-span-7 lg:mt-0">
          <dl className="space-y-10">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <dt className="text-base font-semibold text-foreground">
                  {faq.q}
                </dt>
                <dd className="mt-2 text-base text-muted-foreground">
                  {faq.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
