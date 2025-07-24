import Link from "next/link";

type LinkItem = {
  label: string;
  href: string;
};

type Button = {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "outline" | "destructive";
};

type Props = React.ComponentProps<"div"> & {
  title: string;
  returnTo?: string;
  breadcrumbs?: LinkItem[];
  actions?: Button[];
};

export function AppPageHeading({
  title,
  returnTo,
  breadcrumbs,
  actions,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div>
          <div>
            {returnTo && (
              <nav aria-label="Back" className="sm:hidden">
                <Link
                  href={returnTo}
                  className="flex items-center text-sm font-medium text-muted-foreground"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden={true}
                    data-slot="icon"
                    className="mr-1 -ml-1 w-5 shrink-0 text-muted-foreground"
                  >
                    <path
                      fillRule="evenodd"
                      d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Back
                </Link>
              </nav>
            )}
            {breadcrumbs && (
              <nav aria-label="Breadcrumb" className="hidden sm:flex">
                <ol className="flex items-center space-x-4">
                  {breadcrumbs.map((breadcrumb, index) => (
                    <li key={breadcrumb.href}>
                      <div className="flex items-center">
                        <Link
                          href={breadcrumb.href}
                          className="text-sm font-medium text-muted-foreground"
                        >
                          {breadcrumb.label}
                        </Link>
                        {index < breadcrumbs.length - 1 && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden={true}
                            data-slot="icon"
                            className="mx-2 h-5 w-5 text-muted-foreground"
                          >
                            <path
                              fillRule="evenodd"
                              d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10l-3.72-3.72a.75.75 0 0 1 0-1.06Z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
          <div className="mt-2 md:flex md:items-center md:justify-between">
            <div className="min-w-[0] flex-[1]">
              <h2 className="text-2xl font-bold text-foreground sm:text-ellipsis sm:text-3xl sm:tracking-tight">
                {title}
              </h2>
            </div>
            <div className="mt-4 flex gap-3 shrink-0 md:mt-0 md:ml-4">
              {actions?.map((action) => (
                <button
                  type="button"
                  key={action.label}
                  onClick={action.onClick}
                  className={getButtonClasses(action.variant || "primary")}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getButtonClasses(variant: string) {
  const shared =
    "inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold shadow-sm ring-1 ring-border ring-inset cursor-pointer";
  switch (variant) {
    case "primary":
      return `${shared} bg-primary text-primary-foreground`;
    case "secondary":
      return `${shared} bg-secondary text-secondary-foreground`;
    case "outline":
      return `${shared} bg-card text-foreground`;
    case "destructive":
      return `${shared} bg-destructive text-destructive-foreground`;
  }
}
