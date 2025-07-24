import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HeroSplitWithScreenShot } from "../../components/hero/HeroSplitWithScreenShot";

const meta = {
  title: "Hero/HeroSplitWithScreenShot",
  component: HeroSplitWithScreenShot,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    mainHeading: "Deploy to the cloud with confidence",
    subHeading:
      "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat.",
    screenShot:
      "https://tailwindcss.com/plus-assets/img/component-images/project-app-screenshot.png",
    leading: (
      <a href="/">
        <span className="sr-only">Your Company</span>
        <img
          alt=""
          src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?shade=600"
          className="h-11 w-auto"
        />
      </a>
    ),
    trailing: (
      <a href="/" className="text-sm/6 font-semibold text-gray-900">
        Log in <span aria-hidden="true">&rarr;</span>
      </a>
    ),
    mainLink: {
      label: "Get started",
      href: "#",
    },
    subLink: {
      label: "Learn more →",
      href: "#",
    },
    announcement: {
      label: "Announcing our next round of funding.",
      href: "#",
    },
    navigations: [
      { label: "product", href: "#" },
      { label: "features", href: "#" },
      { label: "marketplace", href: "#" },
      { label: "company", href: "#" },
    ],
  },
} satisfies Meta<typeof HeroSplitWithScreenShot>;

export default meta;

type Story = StoryObj<typeof HeroSplitWithScreenShot>;

export const Default: Story = {};
