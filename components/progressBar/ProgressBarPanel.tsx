import Link from "next/link";

type Step = {
  label: string;
  href?: string;
  onClick?: () => void;
};

type Props = React.ComponentProps<"div"> & {
  steps: Step[];
  currentIndex: number;
};

export function ProgressBarPanel({
  steps,
  currentIndex,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <nav aria-label="Progress">
        <ol className="rounded-md border border-border md:flex">
          {steps.map((step, index) => (
            <li key={step.label} className="relative md:flex md:flex-1">
              {index < currentIndex ? (
                <CompletedStep
                  label={step.label}
                  href={step.href}
                  onClick={step.onClick}
                />
              ) : index === currentIndex ? (
                <ActiveStep
                  label={step.label}
                  href={step.href}
                  onClick={step.onClick}
                />
              ) : (
                <IncompleteStep
                  label={step.label}
                  href={step.href}
                  onClick={step.onClick}
                />
              )}

              {index < steps.length - 1 && (
                <div
                  aria-hidden={true}
                  className="absolute top-0 right-0 hidden h-full w-5 md:block"
                >
                  <svg
                    fill="none"
                    viewBox="0 0 22 80"
                    preserveAspectRatio="none"
                    className="w-full text-border"
                  >
                    <title>Progress bar separator</title>
                    <path
                      d="M0 -2L20 40L0 82"
                      stroke="currentcolor"
                      vectorEffect="non-scaling-stroke"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

function CompletedStep({ label, href, onClick }: Step) {
  const inner = (
    <span className="flex items-center px-6 py-4 text-sm font-medium">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary group-hover:brightness-120">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden={true}
          data-slot="icon"
          className="size-6 text-white"
        >
          <title>Checkmark</title>
          <path
            fillRule="evenodd"
            d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z"
            clipRule="evenodd"
          />
        </svg>
      </span>
      <span className="ml-4 text-sm font-medium text-foreground">{label}</span>
    </span>
  );

  const wrappperClass = "group flex w-full items-center cursor-pointer";

  if (href) {
    return (
      <Link href={href} className={wrappperClass}>
        {inner}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={wrappperClass}>
        {inner}
      </button>
    );
  }

  return <div className={wrappperClass}>{inner}</div>;
}

function ActiveStep({
  label,
  href,
  onClick,
  index,
}: Step & { index?: number }) {
  const inner = (
    <span className="flex items-center text-sm font-medium">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary">
        <span className="text-primary">
          {index !== undefined ? String(index + 1).padStart(2, "0") : "01"}
        </span>
      </span>
      <span className="ml-4 text-sm font-medium text-primary">{label}</span>
    </span>
  );

  const wrappperClass =
    "flex items-center px-6 py-4 text-sm font-medium cursor-pointer";

  if (href) {
    return (
      <Link href={href} className={wrappperClass}>
        {inner}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={wrappperClass}>
        {inner}
      </button>
    );
  }

  return <div className={wrappperClass}>{inner}</div>;
}

function IncompleteStep({
  label,
  href,
  onClick,
  index,
}: Step & { index?: number }) {
  const inner = (
    <span className="flex items-center px-6 py-4 text-sm font-medium">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border group-hover:border-foreground">
        <span className="text-muted-foreground">
          {index !== undefined ? String(index + 1).padStart(2, "0") : "01"}
        </span>
      </span>
      <span className="ml-4 text-sm font-medium text-muted-foreground">
        {label}
      </span>
    </span>
  );

  const wrappperClass =
    "group flex items-center text-sm font-medium cursor-pointer";

  if (href) {
    return (
      <Link href={href} className={wrappperClass}>
        {inner}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={wrappperClass}>
        {inner}
      </button>
    );
  }

  return <div className={wrappperClass}>{inner}</div>;
}
