import Link from "next/link";
import { cn } from "@/lib/utils";

type Step = {
  label: string;
  href?: string;
  onClick?: () => void;
};

type Props = React.ComponentProps<"div"> & {
  steps: Step[];
  currentIndex: number;
};

export function ProgressBarCircle({
  steps,
  currentIndex,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="mx-auto flex justify-center">
        <nav aria-label="Progress">
          <ol className="flex items-center">
            {steps.map((step, index) => (
              <li
                key={step.label}
                className={cn(
                  index < steps.length - 1 && "pr-8 sm:pr-20",
                  "relative",
                )}
              >
                {index < currentIndex ? (
                  <CompletedStep
                    label={step.label}
                    href={step.href}
                    onClick={step.onClick}
                    isLast={index === steps.length - 1}
                  />
                ) : index === currentIndex ? (
                  <ActiveStep
                    label={step.label}
                    href={step.href}
                    onClick={step.onClick}
                    isLast={index === steps.length - 1}
                  />
                ) : (
                  <IncompleteStep
                    label={step.label}
                    href={step.href}
                    onClick={step.onClick}
                    isLast={index === steps.length - 1}
                  />
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}

function CompletedStep({
  label,
  href,
  onClick,
  isLast,
}: Step & { isLast?: boolean }) {
  const line = !isLast && (
    <div aria-hidden={true} className="absolute inset-0 flex items-center">
      <div className="h-0.5 w-full bg-primary" />
    </div>
  );

  const inner = (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden={true}
        data-slot="icon"
        className="size-5 text-white"
      >
        <path
          fillRule="evenodd"
          d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
          clipRule="evenodd"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </>
  );

  const wrapperClass =
    "group relative flex size-8 items-center justify-center rounded-full bg-primary hover:brightness-120";

  if (href) {
    return (
      <>
        {line}
        <Link href={href} className={wrapperClass}>
          {inner}
        </Link>
      </>
    );
  }

  if (onClick) {
    return (
      <>
        {line}
        <button type="button" onClick={onClick} className={wrapperClass}>
          {inner}
        </button>
      </>
    );
  }

  return (
    <>
      {line}
      <div className={wrapperClass}>{inner}</div>
    </>
  );
}

function ActiveStep({
  label,
  href,
  onClick,
  isLast,
}: Step & { isLast?: boolean }) {
  const line = !isLast && (
    <div aria-hidden={true} className="absolute inset-0 flex items-center">
      <div className="h-0.5 w-full bg-primary" />
    </div>
  );

  const inner = (
    <>
      <span aria-hidden={true} className="size-2.5 rounded-full bg-primary" />
      <span className="sr-only">{label}</span>
    </>
  );

  const wrapperClass =
    "group relative flex size-8 items-center justify-center rounded-full bg-background border border-primary text-primary-foreground cursor-pointer";

  if (href) {
    return (
      <>
        {line}
        <Link href={href} className={wrapperClass}>
          {inner}
        </Link>
      </>
    );
  }

  if (onClick) {
    return (
      <>
        {line}
        <button type="button" onClick={onClick} className={wrapperClass}>
          {inner}
        </button>
      </>
    );
  }

  return (
    <>
      {line}
      <div className={wrapperClass}>{inner}</div>
    </>
  );
}

function IncompleteStep({
  label,
  href,
  onClick,
  isLast,
}: Step & { isLast?: boolean }) {
  const line = !isLast && (
    <div aria-hidden={true} className="absolute inset-0 flex items-center">
      <div className="h-0.5 w-full bg-border" />
    </div>
  );

  const inner = (
    <>
      <span
        aria-hidden={true}
        className="size-2.5 rounded-full bg-background group-hover:bg-border"
      />
      <span className="sr-only">{label}</span>
    </>
  );

  const wrapperClass =
    "group relative flex size-8 items-center justify-center rounded-full bg-background border border-border text-primary-foreground cursor-pointer";

  if (href) {
    return (
      <>
        {line}
        <Link href={href} className={wrapperClass}>
          {inner}
        </Link>
      </>
    );
  }

  if (onClick) {
    return (
      <>
        {line}
        <button type="button" onClick={onClick} className={wrapperClass}>
          {inner}
        </button>
      </>
    );
  }

  return (
    <>
      {line}
      <div className={wrapperClass}>{inner}</div>
    </>
  );
}
