import { cn } from "@/lib/utils";

type Step = {
  label: string;
  message: string;
};

type Props = React.ComponentProps<"div"> & {
  steps: Step[];
  currentIndex: number;
};

export function ProgressBarSimple({
  steps,
  currentIndex,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div>
        <h4 className="sr-only">Status</h4>
        <p className="text-sm font-medium text-foreground">
          {steps[currentIndex]?.message}
        </p>
        <div aria-hidden={true} className="mt-6">
          <div className="overflow-hidden rounded-full bg-muted">
            <div
              className="h-2 rounded-full bg-primary"
              style={{
                width:
                  currentIndex < steps.length - 1
                    ? `${((currentIndex * 2 + 1) / (steps.length * 2)) * 100}%`
                    : "100%",
              }}
            />
          </div>
          <div
            className="mt-6 hidden text-sm font-medium text-muted-foreground sm:grid"
            style={{
              gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
            }}
          >
            {steps.map((step, index) => (
              <div
                key={step.label}
                className={cn(
                  index <= currentIndex
                    ? "text-primary"
                    : "text-muted-foreground",
                  "text-center",
                )}
              >
                {step.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
