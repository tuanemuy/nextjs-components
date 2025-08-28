type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  image: string;
  contacts: {
    name: string;
    description: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  }[];
  form: React.ReactNode;
};

export function ContactSplitWithImage({
  heading,
  description,
  image,
  contacts,
  form,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="lg:absolute lg:inset-0 lg:left-1/2">
        <img
          alt="background"
          src={image}
          className="h-64 w-full bg-muted object-cover sm:h-80 lg:absolute lg:h-full"
        />
      </div>
      <div className="pt-16 pb-24 sm:pt-24 sm:pb-32 lg:mx-auto lg:grid lg:max-w-7xl lg:grid-cols-2 lg:pt-32">
        <div className="px-6 lg:px-8">
          <div className="mx-auto max-w-144 lg:mx-0 lg:max-w-none">
            <h2
              className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
              dangerouslySetInnerHTML={{ __html: heading }}
            />
            <p className="mt-2 text-lg text-muted-foreground">{description}</p>
            <div className="mt-16">{form}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
