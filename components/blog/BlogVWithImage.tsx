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
      href: string;
      avatarUrl?: string;
    };
  }[];
  align?: "left" | "center";
};

export function BlogVWithImage({
  heading,
  description,
  posts,
  align = "center",
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="mx-auto max-w-3xl lg:max-w-4xl">
        <div
          className={`${align === "center" ? "mx-auto text-center" : "mr-auth"} max-w-3xl`}
        >
          <h2
            className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p className="mt-2 text-lg text-muted-foreground">{description}</p>
        </div>
        <div className="mt-16 space-y-20 lg:mt-20">
          {posts.map((post) => (
            <article
              key={post.id}
              className="relative isolate flex flex-col gap-8 lg:flex-row"
            >
              <div className="relative aspect-video sm:aspect-2 lg:aspect-1 lg:w-64 lg:shrink-0">
                <img
                  alt="thumbnail"
                  src={post.thumbnailUrl}
                  className="absolute inset-0 size-full rounded-2xl bg-muted object-cover"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-[oklab(21%_-.00316127_-.0338527/.1)] ring-inset" />
              </div>
              <div>
                <div className="flex items-center gap-x-4 text-xs">
                  <time
                    dateTime={post.date.toISOString()}
                    className="text-muted-foreground"
                  >
                    {post.date.toLocaleDateString()}
                  </time>
                  <Link
                    href={post.category.href}
                    className="relative z-10 rounded-full bg-muted px-3 py-1.5 font-medium text-muted-foreground"
                  >
                    {post.category.label}
                  </Link>
                </div>
                <div className="psc relative max-w-144">
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    <Link href={post.href}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-5 text-sm text-muted-foreground">
                    {post.description}
                  </p>
                </div>
                {post.author && (
                  <div className="mt-6 flex border-t border-foreground pt-6">
                    <div className="relative flex items-center gap-x-4">
                      <div className="relative size-10 rounded-full bg-muted overflow-hidden">
                        {post.author.avatarUrl && (
                          <img
                            alt={post.author.name}
                            src={post.author.avatarUrl}
                            className="size-full object-cover"
                          />
                        )}
                      </div>
                      <div className="text-sm">
                        <p className="font-semibold text-foreground">
                          <Link href={post.author.href}>
                            <span className="absolute inset-0" />
                            {post.author.name}
                          </Link>
                        </p>
                        <p className="text-muted-foreground">
                          {post.author.role}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
