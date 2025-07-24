type Props = React.ComponentProps<"div"> & {
  heading: string;
  logos: {
    name: string;
    url: string;
  }[];
  aspectRatio: "default" | "square" | "video";
};

export function LogoCloud({
  heading,
  logos,
  aspectRatio = "default",
  className,
  ...props
}: Props) {
  const aspectClass =
    aspectRatio === "square"
      ? "aspect-square"
      : aspectRatio === "video"
        ? "aspect-video"
        : "aspect-[3/2]";
  return (
    <div className={className} {...props}>
      <h2
        className="text-center text-lg/8 font-semibold text-foreground break-keep wrap-anywhere"
        dangerouslySetInnerHTML={{ __html: heading }}
      />
      <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
        {logos.map(({ name, url }) => (
          <img
            key={name}
            className={`col-span-2 ${aspectClass} object-contain lg:col-span-1`}
            src={url}
            alt={name}
            width="158"
          />
        ))}
      </div>
    </div>
  );
}
