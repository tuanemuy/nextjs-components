import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  posts: {
    id: number;
    title: string;
    href: string;
    description: string;
    date: Date;
    thumbnailUrl: string;
    category: { label: string; href: string };
    author?: {
      name: string;
      role: string;
      avatarUrl?: string;
    };
  }[];
  align?: "left" | "center";
};

export function BlogHWithBackgroundImage({
  heading,
  description,
  posts,
  align = "left",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div
        className={`${align === "center" ? "mx-auto text-center" : "mr-auth"} max-w-3xl`}
      >
        <h2
          className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <p className="mt-2 text-lg text-muted-foreground">{description}</p>
      </div>
      <div className="mx-auto mt-16 grid max-w-3xl [grid-auto-rows:minmax(0, 1fr)] grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="dark relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-muted px-8 pt-80 pb-8 sm:pt-48 lg:pt-80"
          >
            <img
              alt="thumbnail"
              src={post.thumbnailUrl}
              className="absolute inset-0 -z-10 size-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background" />
            <div className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-[oklab(21%_-.00316127_-.0338527/.1)] ring-inset" />
            <div className="flex flex-wrap items-center gap-y-1 overflow-hidden text-sm text-muted-foreground">
              <time dateTime={post.date.toISOString()} className="mr-8">
                {post.date.toLocaleDateString()}
              </time>
              {post.author && (
                <div className="-ml-4 flex items-center gap-x-4">
                  <svg
                    viewBox="0 0 2 2"
                    className="-ml-0.5 w-0.5 flex-none fill-muted-foreground"
                  >
                    <title>Dot</title>
                    <circle r="1" cx="1" cy="1" />
                  </svg>
                  <div className="flex gap-x-2.5">
                    <div className="relative size-6 flex-none rounded-full bg-muted overflow-hidden">
                      <img
                        alt={post.author.name}
                        src={post.author.avatarUrl}
                        className="size-full object-cover"
                      />
                    </div>
                    {post.author.name}
                  </div>
                </div>
              )}
            </div>
            <h3 className="mt-3 text-lg font-semibold text-foreground">
              <Link href={post.href}>
                <span className="absolute inset-0" />
                {post.title}
              </Link>
            </h3>
          </article>
        ))}
      </div>
    </div>
  );
}
