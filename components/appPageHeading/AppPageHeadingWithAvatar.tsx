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
  actions?: Button[];
};

export function AppPageHeadingWithAvatar({
  name,
  description,
  avatarUrl,
  actions,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex items-start space-x-5">
            <div className="shrink-0">
              <div className="relative size-16 bg-muted rounded-full overflow-hidden">
                {avatarUrl && (
                  <img
                    alt={name}
                    src={avatarUrl}
                    className="size-16 rounded-full object-cover"
                  />
                )}
                <span
                  aria-hidden={true}
                  className="absolute inset-0 rounded-full inset-shadow-sm"
                />
              </div>
            </div>
            <div className="pt-1.5">
              <h1 className="text-2xl font-bold text-foreground">{name}</h1>
              <p className="text-sm font-medium text-muted-foreground">
                {description}
              </p>
            </div>
          </div>
          <div className="mt-4 flex gap-3 shrink-0 md:mt-0 md:ml-4">
            {actions?.map((action) => {
              if (action.href) {
                return (
                  <Link
                    key={action.label}
                    href={action.href}
                    className={getButtonClasses(action.variant || "primary")}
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
                    className={getButtonClasses(action.variant || "primary")}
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
