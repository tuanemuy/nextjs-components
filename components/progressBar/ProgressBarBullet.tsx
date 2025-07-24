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

export function ProgressBarBullet({
  steps,
  currentIndex,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <nav aria-label="Progress" className="flex items-center justify-center">
        <p className="text-sm font-medium">
          Step {currentIndex + 1} of {steps.length}
        </p>
        <ol className="ml-8 flex items-center space-x-5">
          {steps.map((step, index) => (
            <li key={step.label}>
              <SingleStep
                step={step}
                status={
                  index < currentIndex
                    ? "completed"
                    : index === currentIndex
                      ? "active"
                      : "upcoming"
                }
              />
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

type SingleStepProps = {
  step: Step;
  status: "active" | "completed" | "upcoming";
};

function SingleStep({ step, status }: SingleStepProps) {
  const wrapperClasses = "relative flex items-center justify-center";
  const baseClasses = "block size-2.5 rounded-full cursor-pointer";
  const statusClasses =
    status === "upcoming"
      ? "bg-muted hover:bg-primary"
      : "bg-primary hover:bg-primary/50";

  const active = (
    <span aria-hidden={true} className="absolute flex size-5 p-px">
      <span className="size-full rounded-full bg-primary/20" />
    </span>
  );

  if (step.href) {
    return (
      <Link href={step.href} className={wrapperClasses}>
        <span className="sr-only">{step.label}</span>
        <span aria-hidden={true} className={cn(baseClasses, statusClasses)} />
        {status === "active" && <>{active}</>}
      </Link>
    );
  }

  if (step.onClick) {
    return (
      <button type="button" onClick={step.onClick} className={wrapperClasses}>
        <span className="sr-only">{step.label}</span>
        <span aria-hidden={true} className={cn(baseClasses, statusClasses)} />
        {status === "active" && <>{active}</>}
      </button>
    );
  }

  return (
    <div className={wrapperClasses}>
      <span className="sr-only">{step.label}</span>
      <span aria-hidden={true} className={cn(baseClasses, statusClasses)} />
      {status === "active" && <>{active}</>}
    </div>
  );
}
