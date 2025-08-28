import Link from "next/link";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  description: string;
  photoUrl: string;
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
  link: {
    label: string;
    href: string;
  };
};

export function BlogWithPhoto({
  heading,
  description,
  photoUrl,
  posts,
  link,
  className,
  ...props
}: Props) {
  return (
    <div className={className} {...props}>
      <div className="mx-auto flex max-w-3xl flex-col items-end justify-between gap-16 lg:mx-0 lg:max-w-none lg:flex-row">
        <div className="w-full lg:max-w-lg lg:flex-auto">
          <h2
            className="text-3xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-4xl"
            dangerouslySetInnerHTML={{ __html: heading }}
          />
          <p className="mt-6 text-xl text-muted-foreground">{description}</p>
          <img
            alt={heading}
            src={photoUrl}
            className="mt-16 aspect-6/5 w-full rounded-2xl bg-muted object-cover lg:aspect-auto lg:h-138"
          />
        </div>
        <div className="w-full lg:max-w-none lg:flex-auto">
          <ul className="-my-8">
            {posts.map((post) => (
              <li key={post.id} className="py-8 border-b">
                <article className="relative flex flex-wrap gap-x-3">
                  <h3 className="w-full flex-none text-lg font-semibold tracking-tight text-foreground">
                    <Link href={post.href}>
                      {post.title}
                      <span aria-hidden={true} className="absolute inset-0" />
                    </Link>
                  </h3>
                  <p className="mt-2 w-full flex-none text-base text-muted-foreground">
                    {post.description}
                  </p>
                  <time
                    dateTime={posts[0].date.toISOString()}
                    className="mt-4 flex items-center gap-x-3 text-base text-muted-foreground"
                  >
                    {posts[0].date.toLocaleDateString()}
                  </time>
                </article>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex pt-8">
            <Link
              href={link.href}
              className="text-sm font-semibold text-primary"
            >
              {link.label} <span aria-hidden={true}>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
