import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  description: string;
  icon: React.ReactNode;
  navigations: {
    heading: string;
    links: {
      label: string;
      href: string;
    }[];
  }[];
  socials?: {
    name: string;
    href: string;
    icon: React.ReactNode;
  }[];
  copyright: string;
};

export function FooterColumns({
  description,
  icon,
  navigations,
  socials = [],
  copyright,
  className,
  ...props
}: Props) {
  return (
    <footer className={className} {...props}>
      <div className="pt-16 pb-8 sm:pt-24 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            {icon}
            <p className="text-sm text-balance text-muted-foreground">
              {description}
            </p>
            <div className="flex gap-x-6">
              {socials.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground"
                >
                  <span className="sr-only">{social.name}</span>
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-16 grid gap-8 xl:col-span-2 xl:mt-0">
            <div className="grid grid-cols-2 md:grid-cols-4 md:gap-8">
              {navigations.map((nav) => (
                <div key={nav.heading} className="mt-12 md:mt-0">
                  <h3 className="text-sm font-semibold text-foreground">
                    {nav.heading}
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {nav.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm text-muted-foreground"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 border-t pt-8 sm:mt-20 lg:mt-24">
          <p className="text-sm text-muted-foreground">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
