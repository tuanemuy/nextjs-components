type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  contacts: {
    name: string;
    description: string;
  }[];
};

export function ContactGrid({
  heading,
  description,
  contacts,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div>
          <h2
            className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p className="mt-4 text-base text-muted-foreground">{description}</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-2 lg:gap-8">
          {contacts.map((contact) => (
            <div key={contact.name} className="rounded-2xl bg-muted p-10">
              <h3 className="text-base font-semibold text-foreground">
                {contact.name}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                {contact.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
