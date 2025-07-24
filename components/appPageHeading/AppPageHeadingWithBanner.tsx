import Link from "next/link";

type Button = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "destructive";
};

type Props = React.ComponentProps<"div"> & {
  name: string;
  description: string;
  avatarUrl?: string;
  bannerUrl?: string;
  actions?: Button[];
};

export function AppPageHeadingWithBanner({
  name,
  description,
  avatarUrl,
  bannerUrl,
  actions,
  className,
  ...props
}: Props) {
  return (
    <div className={`pb-6 ${className}`} {...props}>
      <div>
        <div className="h-32 w-full overflow-hidden lg:h-48">
          {bannerUrl && (
            <img
              alt="banner"
              src={bannerUrl}
              className="size-full object-cover"
            />
          )}
        </div>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="-mt-12 sm:-mt-16 sm:flex sm:items-end">
            <div className="flex">
              <div className="relative size-24 sm:size-32 sm:mr-4 rounded-full bg-muted ring-4 ring-background overflow-hidden">
                <img
                  alt={name}
                  src={avatarUrl}
                  className="size-full object-cover"
                />
              </div>
            </div>
            <div className="mt-6 sm:flex sm:min-w-0 sm:flex-1 sm:items-center sm:justify-end sm:pb-1">
              <div className="mt-6 min-w-0 flex-1 sm:hidden md:block">
                <h1 className="text-ellipsis text-2xl font-bold text-foreground">
                  {name}
                </h1>
              </div>
              <div className="mt-6 flex gap-3 shrink-0 md:ml-4">
                {actions?.map((action) => {
                  if (action.href) {
                    return (
                      <Link
                        key={action.label}
                        href={action.href}
                        className={getButtonClasses(
                          action.variant || "primary",
                        )}
                      >
                        {action.label}
                      </Link>
                    );
                  }

                  if (action.onClick) {
                    return (
                      <button
                        type="button"
                        key={action.label}
                        onClick={action.onClick}
                        className={getButtonClasses(
                          action.variant || "primary",
                        )}
                      >
                        {action.label}
                      </button>
                    );
                  }
                })}
              </div>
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
