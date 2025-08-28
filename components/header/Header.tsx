"use client";

import { useState } from "react";
import Link from "next/link";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"header"> & {
  icon: {
    name: string;
    href: string;
    component: React.ReactNode;
  };
  navigations: {
    label: string;
    href: string;
  }[];
  trailing: React.ReactNode;
  color?: "default" | "primary";
  align?: "left" | "center" | "right";
  fixed?: boolean;
  border?: "shadow" | "solid" | "none";
};

export function Header({
  icon,
  navigations,
  trailing,
  color = "default",
  align = "center",
  fixed = false,
  border = "shadow",
  className,
  ...props
}: Props) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={cn(
        color === "default" && "bg-background",
        color === "primary" && "bg-primary",
        fixed && "fixed top-0 left-0 w-full z-50",
        border === "shadow" && "shadow-md",
        border === "solid" && "border-b border-border",
        className,
      )}
      {...props}
    >
      <nav
        aria-label="Global"
        className="flex items-center justify-between p-6 lg:px-8"
      >
        {align === "center" && (
          <>
            <div className="flex lg:flex-1">
              <Link href={icon.href} className="-m-1.5 p-1.5">
                <span className="sr-only">{icon.name}</span>
                {icon.component}
              </Link>
            </div>
            <div className="flex lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-muted-foreground ${color === "primary" && "text-primary-foreground"}`}
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="hidden lg:flex lg:gap-x-12">
              {navigations.map((navigation) => (
                <Link
                  key={navigation.href}
                  href={navigation.href}
                  className={`text-sm/6 font-semibold text-foreground ${color === "primary" && "text-primary-foreground"}`}
                >
                  {navigation.label}
                </Link>
              ))}
            </div>
            <div className="hidden lg:flex lg:flex-1 lg:justify-end">
              {trailing}
            </div>
          </>
        )}
        {align === "left" && (
          <>
            <div className="lg:flex items-center lg:gap-x-12">
              <Link href={icon.href} className="block -m-1.5 p-1.5">
                <span className="sr-only">{icon.name}</span>
                {icon.component}
              </Link>
              <div className="hidden lg:flex lg:gap-x-12">
                {navigations.map((navigation) => (
                  <Link
                    key={navigation.href}
                    href={navigation.href}
                    className={`text-sm/6 font-semibold text-foreground ${color === "primary" && "text-primary-foreground"}`}
                  >
                    {navigation.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-muted-foreground ${color === "primary" && "text-primary-foreground"}`}
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="hidden lg:flex">{trailing}</div>
          </>
        )}
        {align === "right" && (
          <>
            <div className="flex lg:flex-1">
              <Link href={icon.href} className="-m-1.5 p-1.5">
                <span className="sr-only">{icon.name}</span>
                {icon.component}
              </Link>
            </div>
            <div className="lg:flex items-center lg:gap-x-12">
              <div className="hidden lg:flex lg:gap-x-12">
                {navigations.map((navigation) => (
                  <Link
                    key={navigation.href}
                    href={navigation.href}
                    className={`text-sm/6 font-semibold text-foreground ${color === "primary" && "text-primary-foreground"}`}
                  >
                    {navigation.label}
                  </Link>
                ))}
              </div>
              <div className="hidden lg:flex lg:justify-end">{trailing}</div>
            </div>
            <div className="flex lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-muted-foreground ${color === "primary" && "text-primary-foreground"}`}
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon aria-hidden="true" className="size-6" />
              </button>
            </div>
          </>
        )}
      </nav>
      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background p-6 sm:max-w-sm sm:ring-1 sm:ring-border">
          <div className="flex items-center justify-between">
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
                {navigations.map((navigation) => (
                  <Link
                    key={navigation.href}
                    href={navigation.href}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-foreground"
                  >
                    {navigation.label}
                  </Link>
                ))}
              </div>
              <div className="py-6">{trailing}</div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}

export function HeaderMargin() {
  return <div aria-hidden className="h-[70px] md:h-[80px]" />; // Adjust height as needed
}
