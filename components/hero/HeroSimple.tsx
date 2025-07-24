"use client";

import { useState } from "react";

import Link from "next/link";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

type LinkItem = {
  label: string;
  href: string;
};

export type Props = React.ComponentProps<"div"> & {
  leading?: React.ReactNode;
  mainHeading: string;
  subHeading: string;
  mainLink?: LinkItem;
  subLink?: LinkItem;
  announcement?: LinkItem;
  navigations?: LinkItem[];
  trailing?: React.ReactNode;
  align?: "left" | "center";
  backgroundImage?: string;
};

export function HeroSimple({
  leading,
  trailing,
  mainHeading,
  subHeading,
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
        <nav
          aria-label="Global"
          className="flex items-center justify-between p-6 lg:px-8"
        >
          <div className="flex lg:flex-1">{leading}</div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="size-6" />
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

      <div className="relative isolate px-6 pt-14 lg:px-8">
        {backgroundImage && (
          <img
            alt=""
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=2830&amp;q=80&amp;blend=111827&amp;sat=-100&amp;exp=15&amp;blend-mode=multiply"
            className="absolute inset-0 -z-10 w-full h-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-primary-foreground to-primary opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
          />
        </div>
        <div
          className={`${align === "center" ? "mx-auto" : "mr-auto"} max-w-2xl py-32 sm:py-48 lg:py-56`}
        >
          {announcement && (
            <div
              className={`hidden sm:mb-8 sm:flex ${align === "center" ? "sm:justify-center" : "sm:justify-start"}`}
            >
              <div className="relative rounded-full px-3 py-1 text-sm/6 text-muted-foreground border">
                {announcement.label}&nbsp;
                <Link
                  href={announcement.href}
                  className="font-semibold text-primary"
                >
                  <span aria-hidden="true" className="absolute inset-0" />
                  Read more <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          )}
          <div
            className={`${align === "center" ? "text-center" : "text-left"}`}
          >
            <h1
              className="text-5xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-7xl"
              dangerouslySetInnerHTML={{ __html: mainHeading }}
            />
            <p
              className="mt-8 text-lg font-medium text-pretty text-muted-foreground sm:text-xl/8"
              dangerouslySetInnerHTML={{ __html: subHeading }}
            />
            <div
              className={`mt-10 flex items-center ${align === "center" ? "justify-center" : "justify-start"} gap-x-6`}
            >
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
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-144.5 -translate-x-1/2 bg-linear-to-tr from-primary-foreground to-primary opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75"
          />
        </div>
      </div>
    </div>
  );
}
