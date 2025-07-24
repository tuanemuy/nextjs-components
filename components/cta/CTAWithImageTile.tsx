import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  overview: string;
  description: string;
  link: {
    label: string;
    href: string;
  };
  images: string[];
};

export function CTAWithImageTile({
  heading,
  overview,
  description,
  link,
  images,
  className,
  ...props
}: Props) {
  return (
    <div className={`overflow-hidden ${className}`} {...props}>
      <div className="lg:flex">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 lg:mx-0 lg:max-w-none lg:min-w-full lg:flex-none lg:gap-y-8">
          <div className="lg:col-end-1 lg:w-full lg:max-w-lg lg:pb-8">
            <h2
              className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
              dangerouslySetInnerHTML={{ __html: heading }}
            />
            <p className="mt-6 text-xl text-muted-foreground">{overview}</p>
            <p className="mt-6 text-base text-muted-foreground">
              {description}
            </p>
            <div className="mt-10 flex">
              <Link
                href={link.href}
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm"
              >
                {link.label} <span aria-hidden={true}>→</span>
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap items-start justify-end gap-6 sm:gap-8 lg:contents">
            <div className="w-0 flex-auto lg:ml-auto lg:w-auto lg:flex-none lg:self-end">
              <img
                alt=""
                src={images[0]}
                className="aspect-[7/5] w-148 max-w-none rounded-2xl bg-muted object-cover"
              />
            </div>
            <div className="contents lg:col-span-2 lg:col-end-2 lg:ml-auto lg:flex lg:w-148 lg:items-start lg:justify-end lg:gap-x-8">
              <div className="[order:-9999] flex w-64 flex-none justify-end self-end lg:w-auto">
                <img
                  alt=""
                  src={images[1]}
                  className="aspect-[4/3] w-96 max-w-none flex-none rounded-2xl bg-muted object-cover"
                />
              </div>
              <div className="flex w-96 flex-auto justify-end lg:w-auto lg:flex-none">
                <img
                  alt=""
                  src={images[2]}
                  className="aspect-[7/5] w-148 max-w-none flex-none rounded-2xl bg-muted object-cover"
                />
              </div>
              <div className="hidden sm:block sm:w-0 sm:flex-auto lg:w-auto lg:flex-none">
                <img
                  alt=""
                  src={images[3]}
                  className="aspect-[4/3] w-96 max-w-none rounded-2xl bg-muted object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
