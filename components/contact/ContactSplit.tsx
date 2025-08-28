type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  contacts: {
    name: string;
    description: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  }[];
  form: React.ReactNode;
};

export function ContactSplit({
  heading,
  description,
  contacts,
  form,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative px-6 pt-24 pb-20 sm:pt-32 lg:static lg:px-8 lg:py-48">
          <div className="mx-auto max-w-144 lg:mx-0 lg:max-w-none">
            <div className="absolute inset-y-0 left-0 -z-10 w-full overflow-hidden bg-muted lg:w-1/2" />
            <h2
              className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
              dangerouslySetInnerHTML={{ __html: heading }}
            />
            <p className="mt-6 text-lg text-muted-foreground">{description}</p>
            <dl className="mt-10 space-y-4 text-base text-muted-foreground">
              {contacts.map((contact) => (
                <div key={contact.name} className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Address</span>
                    <contact.icon
                      aria-hidden="true"
                      className="size-6 text-muted-foreground"
                    />
                  </dt>
                  <dd
                    dangerouslySetInnerHTML={{ __html: contact.description }}
                  />
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="px-6 pt-20 pb-24 sm:pb-32 lg:px-8 lg:py-48">{form}</div>
      </div>
    </div>
  );
}
