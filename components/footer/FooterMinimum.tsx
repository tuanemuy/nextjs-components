import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  socials?: {
    name: string;
    href: string;
    icon: React.ReactNode;
  }[];
  copyright: string;
};

export function FooterMinimum({
  socials,
  copyright,
  className,
  ...props
}: Props) {
  return (
    <footer className={className} {...props}>
      <div className="py-12 md:flex md:items-center md:justify-between">
        <div className="flex justify-center gap-x-6 md:order-2">
          {socials?.map((social) => (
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
        <p className="mt-8 text-center text-sm text-muted-foreground md:order-1 md:mt-0">
          {copyright}
        </p>
      </div>
    </footer>
  );
}
