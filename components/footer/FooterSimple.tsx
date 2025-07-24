import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  navigations: {
    label: string;
    href: string;
  }[];
  socials?: {
    name: string;
    href: string;
    icon: React.ReactNode;
  }[];
  copyright: string;
};

export function FooterSimple({
  navigations,
  socials,
  copyright,
  className,
  ...props
}: Props) {
  return (
    <footer className={className} {...props}>
      <div className="overflow-hidden py-20 sm:py-24">
        <nav
          aria-label="Footer"
          className="-mb-6 flex flex-wrap justify-center gap-x-12 gap-y-3 text-sm"
        >
          {navigations.map((navigation) => (
            <Link
              key={navigation.href}
              href={navigation.href}
              className="text-muted-foreground"
            >
              {navigation.label}
            </Link>
          ))}
        </nav>
        {socials && (
          <div className="mt-16 flex justify-center gap-x-10">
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
        )}
        <p className="mt-10 text-center text-sm text-muted-foreground">
          {copyright}
        </p>
      </div>
    </footer>
  );
}
