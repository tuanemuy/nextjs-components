type Props = React.ComponentProps<"div"> & {
  catchphrase: string;
  screenShot: string;
};

export function FeatureScreenShot({
  catchphrase,
  screenShot,
  className,
  ...props
}: Props) {
  return (
    <div className={`overflow-hidden ${className}`} {...props}>
      <p
        className="max-w-3xl text-5xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-6xl sm:text-balance"
        dangerouslySetInnerHTML={{ __html: catchphrase }}
      />
      <div className="relative mt-16 aspect-[2432/1442] h-144 sm:h-auto sm:w-[calc(var(--container-7xl)]">
        <div className="absolute -inset-2 rounded-[calc(var(--radius-xl)+calc(var(--spacing)*2))] shadow-sm ring-1 ring-[oklab(100%_0_5.96046e-8/.1)]" />
        <img
          alt=""
          src={screenShot}
          className="h-full rounded-xl shadow-2xl ring-1 ring-[oklab(100%_0_5.96046e-8/.1)]"
        />
      </div>
    </div>
  );
}
