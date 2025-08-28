import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CTAWithScreenshot } from "../../components/cta/CTAWithScreenshot";

const meta = {
  title: "CTA/CTAWithScreenshot",
  component: CTAWithScreenshot,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Boost your productivity. Start using our app today.",
    description:
      "Ac euismod vel sit maecenas id pellentesque eu sed consectetur. Malesuada adipiscing sagittis vel nulla.",
    mainLink: {
      label: "Get started",
      href: "#",
    },
    subLink: {
      label: "Learn more",
      href: "#",
    },
    screenshot:
      "https://tailwindcss.com/plus-assets/img/component-images/dark-project-app-screenshot.png",
  },
} satisfies Meta<typeof CTAWithScreenshot>;

export default meta;

type Story = StoryObj<typeof CTAWithScreenshot>;

export const Default: Story = {};

export const Reverse: Story = {
  args: {
    color: "reverse",
  },
};
