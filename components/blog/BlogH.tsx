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

export function BlogH({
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
        className={`${align === "center" ? "mx-auto text-center" : "mr-auto"}  max-w-3xl`}
      >
        <h2
          className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <p className="mt-2 text-lg/8 text-muted-foreground">{description}</p>
      </div>
      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-16 border-t pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="flex max-w-xl flex-col items-start justify-between"
          >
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
            <div className="group relative">
              <h3 className="mt-3 text-lg/6 font-semibold text-foreground">
                <Link href={post.href}>
                  <span className="absolute inset-0" />
                  {post.title}
                </Link>
              </h3>
              <p className="mt-5 line-clamp-3 text-sm/6 text-muted-foreground">
                {post.description}
              </p>
            </div>
            {post.author && (
              <div className="relative mt-8 flex items-center gap-x-4">
                <div className="size-10 rounded-full bg-muted overflow-hidden">
                  {post.author.avatarUrl && (
                    <img
                      alt={post.author.name}
                      src={post.author.avatarUrl}
                      className="size-full object-cover"
                    />
                  )}
                </div>
                <div className="text-sm/6">
                  <p className="font-semibold text-foreground">
                    <Link href={post.author.href}>
                      <span className="absolute inset-0" />
                      {post.author.name}
                    </Link>
                  </p>
                  <p className="text-muted-foreground">{post.author.role}</p>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
