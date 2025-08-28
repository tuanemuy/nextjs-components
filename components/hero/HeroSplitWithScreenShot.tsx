"use client";

import Link from "next/link";

type LinkItem = {
  label: string;
  href: string;
};

export type Props = React.ComponentProps<"div"> & {
  mainHeading: string;
  subHeading: string;
  screenShot: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  mainLink?: LinkItem;
  subLink?: LinkItem;
  announcement?: LinkItem;
  navigations?: LinkItem[];
  align?: "left" | "center";
};

export function HeroSplitWithScreenShot({
  mainHeading,
  subHeading,
  screenShot,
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
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-24 sm:pb-32 lg:flex lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:shrink-0 lg:pt-8">
          {leading}
          {announcement && (
            <div className="mt-24 sm:mt-32 lg:mt-16">
              <Link href={announcement.href} className="inline-flex space-x-6">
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
            className="mt-10 text-5xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-7xl"
            dangerouslySetInnerHTML={{ __html: mainHeading }}
          />
          <p className="mt-8 text-lg font-medium text-pretty text-muted-foreground sm:text-xl">
            {subHeading}
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            {mainLink && (
              <Link
                href={mainLink.href}
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {mainLink.label}
              </Link>
            )}
            {subLink && (
              <Link
                href={subLink.href}
                className="text-sm font-semibold text-muted-foreground"
              >
                {subLink.label}
              </Link>
            )}
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-3xl sm:mt-24 lg:mt-0 lg:mr-0 lg:ml-10 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="-m-2 rounded-xl bg-muted p-2 ring-1 ring-[oklab(21%_-.00316127_-.0338527/.1)] ring-inset lg:-m-4 lg:rounded-2xl lg:p-4">
              <img
                alt="App screenshot"
                src={screenShot}
                width="2432"
                height="1442"
                className="w-304 rounded-md shadow-2xl ring-1 ring-[oklab(21%_-.00316127_-.0338527/.1)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
