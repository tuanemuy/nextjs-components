"use client";

import Link from "next/link";

type LinkItem = {
  label: string;
  href: string;
};

export type Props = React.ComponentProps<"div"> & {
  mainHeading: string;
  subHeading: string;
  image: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  mainLink?: LinkItem;
  subLink?: LinkItem;
  announcement?: LinkItem;
  navigations?: LinkItem[];
  align?: "left" | "center";
};

export function HeroSplitWithImage({
  mainHeading,
  subHeading,
  image,
  leading,
  trailing,
  mainLink,
  subLink,
  announcement,
  navigations,
  align = "center",
  className = "",
  ...props
}: Props) {
  return (
    <div
      className={`relative isolate bg-background overflow-hidden ${className}`}
      {...props}
    >
      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8">
        <div className="px-6 pt-10 pb-24 sm:pb-32 lg:col-span-7 lg:px-0 lg:pt-40 lg:pb-48 xl:col-span-6">
          <div className="mx-auto max-w-lg lg:mx-0">
            {leading}
            {announcement && (
              <div className="mt-24 sm:mt-32 lg:mt-16">
                <Link
                  href={announcement.href}
                  className="inline-flex space-x-6"
                >
                  <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground ring-1 ring-inset">
                    What's new
                  </span>
                  <span className="inline-flex items-center space-x-2 text-sm font-medium text-muted-foreground">
                    <span>{announcement.label}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden={true}
                      data-slot="icon"
                      className="w-5 text-gray-400"
                    >
                      <path
                        fillRule="evenodd"
                        d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            )}
            <h1
              className="mt-24 text-5xl font-semibold tracking-tight  break-keep wrap-anywhere text-foreground sm:mt-10 sm:text-7xl"
              dangerouslySetInnerHTML={{ __html: mainHeading }}
            />
            <p
              className="mt-8 text-lg font-medium text-pretty text-muted-foreground sm:text-xl"
              dangerouslySetInnerHTML={{ __html: subHeading }}
            />
            <div className="mt-10 flex items-center gap-x-6">
              {mainLink && (
                <Link
                  href={mainLink.href}
                  className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {mainLink.label}
                </Link>
              )}
              {subLink && (
                <Link
                  href={subLink.href}
                  className="text-sm/6 font-semibold text-foreground"
                >
                  {subLink.label}
                </Link>
              )}
            </div>
          </div>
        </div>
        <div className="relative lg:col-span-5 lg:-mr-8 xl:absolute xl:inset-0 xl:left-1/2 xl:mr-0">
          <img
            alt=""
            src={image}
            className="aspect-[3/2] w-full bg-gray-500 object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          />
        </div>
      </div>
    </div>
  );
}
