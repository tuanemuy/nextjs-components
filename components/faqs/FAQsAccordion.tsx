import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

type Props = React.ComponentProps<"div"> & {
  heading: string;
  faqs: {
    q: string;
    a: string;
  }[];
};

export function FAQsAccordion({ heading, faqs, className, ...props }: Props) {
  return (
    <div className={className} {...props}>
      <div className="mx-auto max-w-4xl">
        <h2
          className="text-4xl font-semibold tracking-tight break-keep wrap-anywhere text-foreground sm:text-5xl"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <div className="mt-16">
          <Disclosure>
            {({ open }) => (
              <>
                {faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="py-6 border-t first:border-t-0 last:pb-0"
                  >
                    <DisclosureButton className="flex items-center justify-between w-full gap-2">
                      {faq.q}
                      <ChevronDownIcon
                        className={`size-5 ${open && "rotate-180"}`}
                      />
                    </DisclosureButton>
                    <DisclosurePanel className="mt-4 text-muted-foreground">
                      {faq.a}
                    </DisclosurePanel>
                  </div>
                ))}
              </>
            )}
          </Disclosure>
        </div>
      </div>
    </div>
  );
}
