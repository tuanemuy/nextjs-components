type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  contacts: {
    name: string;
    description: string;
  }[];
  align?: "left" | "center";
};

export function ContactColumns({
  heading,
  description,
  contacts,
  align = "left",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div
        className={`${align === "center" ? "mx-auto text-center" : "mr-auto"}  max-w-3xl`}
      >
        <h2
          className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <p className="mt-2 text-lg/8 text-muted-foreground">{description}</p>
      </div>
      <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-8 text-base sm:grid-cols-2 sm:gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-4">
        {contacts.map((contact) => (
          <div key={contact.name}>
            <h3 className="border-l border-primary pl-6 font-semibold text-foreground">
              {contact.name}
            </h3>
            <address
              className="border-l pt-2 pl-6 text-muted-foreground not-italic"
              dangerouslySetInnerHTML={{ __html: contact.description }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
