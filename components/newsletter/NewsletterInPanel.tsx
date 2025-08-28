import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  description?: string;
  note?: string;
  form: {
    label: string;
    placeholder?: string;
    onSubmit: React.FormEventHandler<HTMLFormElement>;
  };
  color: "card" | "reverse";
  align?: "left" | "center";
};

export function NewsletterInPanel({
  heading,
  description,
  note,
  form,
  color = "card",
  align = "center",
  className,
  ...props
}: Props) {
  return (
    <div className={cn(className, color === "reverse" && "dark")} {...props}>
      <div
        className={cn(
          "relative isolate overflow-hidden text-foreground px-6 py-24 shadow-2xl sm:rounded-3xl sm:px-24 xl:py-32",
          color === "card" && "bg-card border",
          color === "reverse" && "bg-background",
        )}
      >
        <h2
          className={cn(
            align === "center" && "mx-auto text-center",
            "max-w-3xl text-4xl font-semibold tracking-tight text-foreground break-keep wrap-anywhere sm:text-5xl",
          )}
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        {description && (
          <p
            className={cn(
              align === "center" && "mx-auto text-center",
              "mt-6 max-w-lg text-lg text-muted-foreground",
            )}
          >
            {description}
          </p>
        )}
        <form
          className={cn(
            align === "center" && "mx-auto",
            "mt-10 flex max-w-112 gap-x-4",
          )}
        >
          <label htmlFor="email-address" className="sr-only">
            Email address
          </label>
          <input
            id="email-address"
            name="email"
            type="email"
            required
            placeholder={form.placeholder || "Enter your email"}
            autoComplete="email"
            className="min-w-0 flex-auto rounded-md px-3.5 py-2 text-base text-foreground placeholder:text-muted-foreground focus:outline-primary outline outline-border outline-offset-[calc(1px*-1)] focus:outline-2 focus:outline-offset-[calc(2px*-1)] sm:text-sm"
          />
          <button
            type="submit"
            className="flex-none rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:text-primary"
          >
            {form.label}
          </button>
        </form>
        {note && (
          <p
            className={cn(
              align === "center" && "mx-auto text-center",
              "mt-4 text-sm",
            )}
            dangerouslySetInnerHTML={{ __html: note }}
          />
        )}
        <div className="absolute top-1/2 left-1/2 -z-10 size-256 -translate-y-1/2 sm:left-full sm:-ml-80 lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 lg:translate-y-0 bg-[radial-gradient(closest-side,var(--color-secondary),var(--color-primary),transparent)] [mask:radial-gradient(closest-side,white,transparent)]" />
      </div>
    </div>
  );
}
