import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactSplitWithImage } from "../../components/contact/ContactSplitWithImage";
import {
  BuildingOffice2Icon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

const meta = {
  title: "Contact/ContactSplitWithImage",
  component: ContactSplitWithImage,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Get in touch",
    description:
      "Proin volutpat consequat porttitor cras nullam gravida at. Orci molestie a eu arcu. Sed ut tincidunt integer elementum id sem. Arcu sed malesuada et magna.",
    image:
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;crop=focalpoint&amp;fp-x=.4&amp;w=2560&amp;h=3413&amp;&amp;q=80",
    contacts: [
      {
        name: "Address",
        description: "545 Mavis Island<br/>Chicago, IL 99191",
        icon: BuildingOffice2Icon,
      },
      {
        name: "Tel",
        description: "+1 (555) 234-5678",
        icon: PhoneIcon,
      },
      {
        name: "Email",
        description: "hello@example.com",
        icon: EnvelopeIcon,
      },
    ],
    form: (
      <form
        action="#"
        method="POST"
        className="px-6 pt-20 pb-24 sm:pb-32 lg:px-8 lg:py-48"
      >
        <div className="mx-auto max-w-144 lg:mr-0 lg:max-w-lg">
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="first-name"
                className="block text-sm font-semibold text-foreground"
              >
                First name
              </label>
              <div className="mt-2.5">
                <input
                  id="first-name"
                  name="first-name"
                  type="text"
                  autoComplete="given-name"
                  className="block w-full rounded-md text-primary-foreground px-3.5 py-2 text-base text-foreground outline outline-offset-[calc(1px * -1)] text-gray-200 placeholder:text-gray-400 focus:outline-2 focus:outline-offset-[calc(2px * -1)] focus:text-indigo-600"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="last-name"
                className="block text-sm font-semibold text-foreground"
              >
                Last name
              </label>
              <div className="mt-2.5">
                <input
                  id="last-name"
                  name="last-name"
                  type="text"
                  autoComplete="family-name"
                  className="block w-full rounded-md text-primary-foreground px-3.5 py-2 text-base text-foreground outline outline-offset-[calc(1px * -1)] text-gray-200 placeholder:text-gray-400 focus:outline-2 focus:outline-offset-[calc(2px * -1)] focus:text-indigo-600"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-foreground"
              >
                Email
              </label>
              <div className="mt-2.5">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="block w-full rounded-md text-primary-foreground px-3.5 py-2 text-base text-foreground outline outline-offset-[calc(1px * -1)] text-gray-200 placeholder:text-gray-400 focus:outline-2 focus:outline-offset-[calc(2px * -1)] focus:text-indigo-600"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="phone-number"
                className="block text-sm font-semibold text-foreground"
              >
                Phone number
              </label>
              <div className="mt-2.5">
                <input
                  id="phone-number"
                  name="phone-number"
                  type="tel"
                  autoComplete="tel"
                  className="block w-full rounded-md text-primary-foreground px-3.5 py-2 text-base text-foreground outline outline-offset-[calc(1px * -1)] text-gray-200 placeholder:text-gray-400 focus:outline-2 focus:outline-offset-[calc(2px * -1)] focus:text-indigo-600"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-foreground"
              >
                Message
              </label>
              <div className="mt-2.5">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="block w-full rounded-md text-primary-foreground px-3.5 py-2 text-base text-foreground outline outline-offset-[calc(1px * -1)] text-gray-200 placeholder:text-gray-400 focus:outline-2 focus:outline-offset-[calc(2px * -1)] focus:text-indigo-600"
                />
              </div>
            </div>
          </div>
          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              className="rounded-md bg-primary px-3.5 py-2.5 text-center text-sm font-semibold text-primary-foreground shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:text-indigo-600"
            >
              Send message
            </button>
          </div>
        </div>
      </form>
    ),
  },
} satisfies Meta<typeof ContactSplitWithImage>;

export default meta;

type Story = StoryObj<typeof ContactSplitWithImage>;

export const Default: Story = {};
