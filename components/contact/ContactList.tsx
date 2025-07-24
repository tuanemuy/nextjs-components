import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  contacts: {
    name: string;
    description: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    link: {
      label: string;
      href: string;
    };
  }[];
};

export function ContactList({
  heading,
  description,
  contacts,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="sm:text-center">
        <h2
          className="text-4xl font-semibold tracking-tight break-keep text-foreground sm:text-5xl"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <p className="mt-2 text-lg text-muted-foreground">{description}</p>
      </div>
      <div className="mx-auto mt-20 max-w-lg space-y-16">
        {contacts.map((contact) => (
          <div key={contact.name} className="flex gap-x-6">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary">
              <contact.icon
                className="size-6 text-primary-foreground"
                aria-hidden="true"
              />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">
                {contact.name}
              </h3>
              <p className="mt-2 text-base text-muted-foregorund">
                {contact.description}
              </p>
              <p className="mt-4 text-sm font-semibold">
                <Link href={contact.link.href} className="text-primary">
                  {contact.link.label} <span aria-hidden={true}>→</span>
                </Link>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
