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
  navigations?: LinkItem[];
  trailing?: React.ReactNode;
  backgroundImage?: string;
};

export function HeroWithOffsetImage({
  leading,
  trailing,
  mainHeading,
  subHeading,
  image,
  mainLink,
  subLink,
  navigations,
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
        <nav
          aria-label="Global"
          className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
        >
          <div className="flex lg:flex-1">{leading}</div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-muted-foreground"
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
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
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
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            {trailing}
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
      </header>
      <div className="relative isolate overflow-hidden bg-gradient-to-r from-primary/30 pt-14">
        <div
          aria-hidden={true}
          className="absolute inset-y-0 right-1/2 -z-10 -mr-96 w-[200%] origin-[100%_0] transform -skew-x-30 text-primary-foreground shadow-md ring-1 ring-[oklch(96.2% .018 272.314)] bg-background sm:-mr-80 lg:-mr-96"
        />
        <div className="mx-auto max-w-7xl px-6 py-32 sm:py-40 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:grid lg:max-w-none lg:grid-cols-2 lg:gap-x-16 lg:gap-y-8 xl:grid-cols-1 xl:grid-rows-1 xl:gap-x-8">
            <h1
              className="max-w-2xl text-5xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-7xl lg:col-span-2 xl:col-auto"
              dangerouslySetInnerHTML={{ __html: mainHeading }}
            />
            <div className="mt-6 max-w-144 lg:mt-0 xl:col-end-1 xl:row-start-1">
              <p
                className="text-lg font-medium text-pretty text-muted-foreground sm:text-xl"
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
            <img
              alt=""
              src={image}
              className="mt-10 aspect-[6/5] w-full max-w-lg rounded-2xl object-cover sm:mt-16 lg:mt-0 lg:max-w-none xl:row-span-2 xl:row-end-2 xl:mt-36"
            />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-background sm:h-32" />
      </div>
    </div>
  );
}
