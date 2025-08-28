"use client";

import { useState } from "react";

import Link from "next/link";
import { Dialog, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

type LinkItem = {
  label: string;
  href: string;
};

export type Props = React.ComponentProps<"div"> & {
  leading?: React.ReactNode;
  mainHeading: string;
  subHeading: string;
  image: string;
  mainLink?: LinkItem;
  subLink?: LinkItem;
  announcement?: LinkItem;
  navigations?: LinkItem[];
  trailing?: React.ReactNode;
  align?: "left" | "center";
  backgroundImage?: string;
};

export function HeroWithAngledImage({
  leading,
  trailing,
  mainHeading,
  subHeading,
  image,
  mainLink,
  subLink,
  announcement,
  navigations,
  align = "center",
  backgroundImage,
  className = "",
  ...props
}: Props) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className={`relative bg-background overflow-hidden ${className} ${backgroundImage && "dark"}`}
      {...props}
    >
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl">
          <div className="px-6 pt-6 lg:max-w-3xl lg:pr-0 lg:pl-8">
            <nav
              aria-label="Global"
              className="flex items-center justify-between lg:justify-start"
            >
              {leading}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="-m-2.5 rounded-md p-2.5 text-muted-foreground lg:hidden"
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  aria-hidden={true}
                  data-slot="icon"
                  className="w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              </button>
              <div className="hidden lg:ml-12 lg:flex lg:gap-x-14">
                {navigations?.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-sm/6 font-semibold text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
            <Dialog
              open={mobileMenuOpen}
              onClose={setMobileMenuOpen}
              className="lg:hidden"
            >
              <div className="fixed inset-0 z-50" />
              <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background p-6 sm:max-w-sm sm:ring-1 sm:ring-sidebar-border">
                <div className="flex items-center justify-between">
                  {leading}
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="-m-2.5 rounded-md p-2.5 text-muted-foreground"
                  >
                    <span className="sr-only">Close menu</span>
                    <XMarkIcon aria-hidden="true" className="size-6" />
                  </button>
                </div>
                <div className="mt-6 flow-root">
                  <div className="-my-6 divide-y divide-border">
                    <div className="space-y-2 py-6">
                      {navigations?.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-foreground hover:bg-muted"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <div className="py-6">{trailing}</div>
                  </div>
                </div>
              </DialogPanel>
            </Dialog>
          </div>
        </div>
      </header>
      <div className="relative">
        <div className="mx-auto max-w-7xl">
          <div className="relative z-10 pt-14 lg:w-full lg:max-w-3xl">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden={true}
              className="absolute inset-y-0 right-8 hidden h-full w-114 translate-x-1/2 transform fill-(--color-background) lg:block"
            >
              <polygon points="0,0 90,0 50,100 0,100" />
            </svg>
            <div className="relative px-6 py-32 sm:py-40 lg:px-8 lg:py-56 lg:pr-0">
              <div className="mx-auto max-w-3xl lg:mx-0 lg:max-w-2xl">
                {announcement && (
                  <div className="hidden sm:mb-10 sm:flex">
                    <div className="relative rounded-full px-3 py-1 text-sm text-muted-foreground border">
                      {announcement.label}&nbsp;
                      <Link
                        href={announcement.href}
                        className="font-semibold whitespace-nowrap text-primary"
                      >
                        <span aria-hidden={true} className="absolute inset-0" />
                        Read more <span aria-hidden={true}>→</span>
                      </Link>
                    </div>
                  </div>
                )}
                <h1
                  className="text-5xl font-semibold tracking-tight text-pretty break-keep wrap-anywhere text-foreground sm:text-7xl"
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
          </div>
        </div>
        <div className="bg-muted lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            alt=""
            src={image}
            className="aspect-[3/2] object-cover lg:aspect-auto lg:w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}
