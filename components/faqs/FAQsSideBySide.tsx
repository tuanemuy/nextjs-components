type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  faqs: {
    q: string;
    a: string;
  }[];
};

export function FAQsSideBySide({
  heading,
  description,
  faqs,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <h2
        className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
        dangerouslySetInnerHTML={{ __html: heading }}
      />
      <dl className="mt-20">
        {faqs.map((faq) => (
          <div
            key={faq.q}
            className="py-8 border-t first:pt-0 first:border-t-0 last:pb-0 lg:grid lg:grid-cols-12 lg:gap-8"
          >
            <dt className="text-base font-semibold text-foreground lg:col-span-5">
              {faq.q}
            </dt>
            <dd className="mt-4 lg:col-span-7 lg:mt-0">
              <p className="text-base text-muted-foreground">{faq.a}</p>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
