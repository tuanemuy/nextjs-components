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

export function ProgressBarBulletWithText({
  steps,
  currentIndex,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <nav aria-label="Progress" className="flex justify-center">
        <ol className="space-y-6">
          {steps.map((step, index) => (
            <li key={step.label}>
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
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

function CompletedStep({ label, href, onClick }: Step) {
  const inner = (
    <>
      <span className="relative flex size-5 shrink-0 items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
          data-slot="icon"
          className="size-full text-primary"
        >
          <title>Dot</title>
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
            clipRule="evenodd"
          />
        </svg>
      </span>
      <span className="ml-3 text-sm font-medium text-muted-foreground">
        {label}
      </span>
    </>
  );

  const wrapperClass = "flex items-center cursor-pointer";

  if (href) {
    return (
      <Link href={href} className={wrapperClass}>
        {inner}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={wrapperClass}>
        {inner}
      </button>
    );
  }

  return <div className={wrapperClass}>{inner}</div>;
}

function ActiveStep({ label, href, onClick }: Step) {
  const inner = (
    <>
      <span
        aria-hidden
        className="relative flex size-5 shrink-0 items-center justify-center"
      >
        <span className="absolute size-4 rounded-full bg-primary/20" />
        <span className="relative block size-2 rounded-full bg-primary" />
      </span>
      <span className="ml-3 text-sm font-medium text-primary">{label}</span>
    </>
  );

  const wrapperClass = "flex items-center cursor-pointer";

  if (href) {
    return (
      <Link href={href} className={wrapperClass}>
        {inner}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={wrapperClass}>
        {inner}
      </button>
    );
  }

  return <div className={wrapperClass}>{inner}</div>;
}

function IncompleteStep({ label, href, onClick }: Step) {
  const inner = (
    <>
      <div
        aria-hidden={true}
        className="relative flex size-5 shrink-0 items-center justify-center"
      >
        <div className="size-2 rounded-full bg-muted" />
      </div>
      <p className="ml-3 text-sm font-medium text-muted-foreground">{label}</p>
    </>
  );

  const wrapperClass = "flex items-center cursor-pointer";

  if (href) {
    return (
      <Link href={href} className={wrapperClass}>
        {inner}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={wrapperClass}>
        {inner}
      </button>
    );
  }

  return <div className={wrapperClass}>{inner}</div>;
}
