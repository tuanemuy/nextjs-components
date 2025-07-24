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

export function HeroWithScreenShot({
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className={`relative isolate bg-background overflow-hidden ${className}`}
      {...props}
    >
      <header className="absolute inset-x-0 top-0 z-50">
        <nav
          aria-label="Global"
          className="flex items-center justify-between p-6 lg:px-8"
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
      <div className="relative isolate pt-14">
        <div
          aria-hidden={true}
          className="absolute inset-x-0 -top-40 -z-10 transform overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            className="relative left-[calc(50% - 11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 [rotate:30deg] bg-gradient-to-r from-primary-foreground to-primary opacity-30 sm:left-[calc(50% - 30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%,100% 61.6%,97.5% 26.9%,85.5% 0.1%,80.7% 2%,72.5% 32.5%,60.2% 62.4%,52.4% 68.1%,47.5% 58.3%,45.2% 34.5%,27.5% 76.7%,0.1% 64.9%,17.9% 100%,27.6% 76.8%,76.1% 97.7%,74.1% 44.1%)",
            }}
          />
        </div>
        <div className="py-24 sm:py-32 lg:pb-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1
                className="text-5xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-7xl"
                dangerouslySetInnerHTML={{ __html: mainHeading }}
              />
              <p
                className="mt-8 text-lg font-medium text-pretty text-muted-foreground sm:text-xl"
                dangerouslySetInnerHTML={{ __html: subHeading }}
              />
              <div className="mt-10 flex items-center justify-center gap-x-6">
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
            <div className="mt-16 flow-root sm:mt-24">
              <div className="-m-2 rounded-xl bg-muted p-2 ring-1 ring-[oklab(21%_-.00316127_-.0338527/.1)] ring-inset lg:-m-4 lg:rounded-2xl lg:p-4">
                <img
                  alt="App screenshot"
                  src={screenShot}
                  width="2432"
                  height="1442"
                  className="rounded-md shadow-2xl ring-1 ring-[oklab(21%_-.00316127_-.0338527/.1)]"
                />
              </div>
            </div>
          </div>
        </div>
        <div
          aria-hidden={true}
          className="absolute inset-x-0 top-[calc(100% - 13rem)] -z-10 transform overflow-hidden blur-3xl sm:top-[calc(100% - 30rem)]"
        >
          <div
            className="relative left-[calc(50% + 3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-r from-primary-foreground to-primary opacity-30 sm:left-[calc(50% + 36rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%,100% 61.6%,97.5% 26.9%,85.5% 0.1%,80.7% 2%,72.5% 32.5%,60.2% 62.4%,52.4% 68.1%,47.5% 58.3%,45.2% 34.5%,27.5% 76.7%,0.1% 64.9%,17.9% 100%,27.6% 76.8%,76.1% 97.7%,74.1% 44.1%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
