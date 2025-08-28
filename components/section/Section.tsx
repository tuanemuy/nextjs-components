import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"section"> & {
  padding?: "sm" | "md" | "lg" | "none";
  color?: "default" | "reverse" | "primary";
  follow?: boolean;
  last?: boolean;
  wrap?: boolean;
  backgroundImage?: string;
  children: React.ReactNode;
};

export function Section({
  padding = "md",
  color = "default",
  follow = false,
  last = false,
  wrap = true,
  backgroundImage,
  children,
  className,
  ...props
}: Props) {
  return (
    <section
      className={cn(
        "relative overflow-x-hidden",
        color === "reverse" && "dark",
        color === "primary" ? "bg-primary" : "bg-background",
        backgroundImage && "isolate bg-transparent",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          padding === "sm" && "py-12",
          padding === "md" && "py-32",
          padding === "lg" && "py-48",
          follow && "pt-0",
          last && "pb-0",
          wrap &&
            "max-w-[92%] sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl",
          color === "primary" && "dark",
          backgroundImage && "force-dark",
          "relative w-full mx-auto",
        )}
      >
        {children}
      </div>

      {backgroundImage && (
        <>
          <img
            alt="Background"
            src={backgroundImage}
            className="absolute inset-0 -z-10 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          >
            <div
              style={{
                clipPath:
                  "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
              }}
              className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-accent to-primary opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
            />
          </div>
        </>
      )}
    </section>
  );
}
