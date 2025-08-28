import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CTAInPanel } from "../../components/cta/CTAInPanel";

const meta = {
  title: "CTA/CTAInPanel",
  component: CTAInPanel,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Boost your productivity today",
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
  },
} satisfies Meta<typeof CTAInPanel>;

export default meta;

type Story = StoryObj<typeof CTAInPanel>;

export const Default: Story = {};

export const Reverse: Story = {
  args: {
    color: "reverse",
  },
};
