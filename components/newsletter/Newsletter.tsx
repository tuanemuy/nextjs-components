import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  note?: string;
  form: {
    label: string;
    placeholder?: string;
    onSubmit: React.FormEventHandler<HTMLFormElement>;
  };
  color: "default" | "primary";
};

export function Newsletter({
  heading,
  note,
  form,
  color = "default",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        <h2
          className={cn(
            color === "primary" ? "text-primary-foreground" : "text-foreground",
            "max-w-144 text-3xl font-semibold tracking-tight text-balance break-keep wrap-anywhere sm:text-4xl lg:col-span-7",
          )}
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <form
          onSubmit={form.onSubmit}
          className="w-full max-w-112 lg:col-span-5 lg:pt-2"
        >
          <div className="flex gap-x-4">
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
              className={cn(
                color === "primary"
                  ? "text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-primary-foreground"
                  : "text-foreground placeholder:text-muted-foreground focus:outline-primary",
                "min-w-0 flex-auto rounded-md px-3.5 py-2 text-base outline outline-border outline-offset-[calc(1px*-1)] focus:outline-2 focus:outline-offset-[calc(2px*-1)] sm:text-sm",
              )}
            />
            <button
              type="submit"
              className={cn(
                color === "primary"
                  ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  : "bg-primary text-primary-foreground hover:bg-primary/90",
                "flex-none rounded-md px-3.5 py-2.5 text-sm font-semibold shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2",
              )}
            >
              {form.label}
            </button>
          </div>
          {note && (
            <p
              className="mt-4 text-sm"
              dangerouslySetInnerHTML={{ __html: note }}
            />
          )}
        </form>
      </div>
    </div>
  );
}
