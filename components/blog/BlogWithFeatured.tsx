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
};

export function BlogWithFeatured({
  heading,
  description,
  posts,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:gap-y-16 lg:grid-cols-2">
        {posts[0] && (
          <article className="mx-auto w-full max-w-3xl lg:mx-0 lg:max-w-none">
            <time
              dateTime={posts[0].date.toISOString()}
              className="block text-sm text-muted-foreground"
            >
              {posts[0].date.toLocaleDateString()}
            </time>
            <h2
              id="featured-post"
              className="mt-4 text-3xl font-semibold tracking-tight text-pretty text-foreground sm:text-4xl"
            >
              {posts[0].title}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {posts[0].description}
            </p>
            <div className="mt-4 flex flex-col justify-between gap-6 sm:mt-8 sm:flex-row-reverse sm:gap-8 lg:mt-4 lg:flex-col">
              <div className="flex">
                <Link
                  href={posts[0].href}
                  aria-describedby="featured-post"
                  className="text-sm font-semibold text-primary"
                >
                  Continue reading <span aria-hidden={true}>→</span>
                </Link>
              </div>
              {posts[0].author && (
                <div className="flex lg:border-t lg:pt-8">
                  <Link
                    href={posts[0].author.href}
                    className="flex gap-x-2.5 text-sm font-semibold text-foreground"
                  >
                    <div className="relative size-6 rounded-full bg-muted overflow-hidden">
                      {posts[0].author.avatarUrl && (
                        <img
                          alt={posts[0].author.name}
                          src={posts[0].author.avatarUrl}
                          className="size-full object-cover"
                        />
                      )}
                    </div>
                    {posts[0].author.name}
                  </Link>
                </div>
              )}
            </div>
          </article>
        )}
        <div className="mx-auto w-full max-w-3xl pt-12 sm:pt-16 lg:mx-0 lg:max-w-none lg:pt-0">
          <div className="-my-12 border-t lg:border-t-0">
            {posts.slice(1).map((post) => (
              <article key={post.id} className="py-12 not-first:border-t">
                <div className="relative max-w-144">
                  <time
                    dateTime={post.date.toISOString()}
                    className="block text-sm text-muted-foreground"
                  >
                    {post.date.toLocaleDateString()}
                  </time>
                  <h2 className="mt-2 text-lg font-semibold text-foreground">
                    <Link href={post.href}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {post.description}
                  </p>
                </div>
                {post.author && (
                  <div className="mt-4 flex">
                    <Link
                      href={post.author.href}
                      className="relative flex gap-x-2.5 text-sm font-semibold text-foreground"
                    >
                      <div className="relative size-6 rounded-full bg-muted overflow-hidden">
                        {post.author.avatarUrl && (
                          <img
                            alt={post.author.name}
                            src={post.author.avatarUrl}
                            className="size-full object-cover"
                          />
                        )}
                      </div>
                      {post.author.name}
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
