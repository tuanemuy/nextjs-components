import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CTA } from "../../components/cta/CTA";

const meta = {
  title: "CTA/CTA",
  component: CTA,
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
  },
} satisfies Meta<typeof CTA>;

export default meta;

type Story = StoryObj<typeof CTA>;

export const Default: Story = {};

export const Centered: Story = {
  args: {
    align: "center",
  },
};

export const Gradient: Story = {
  args: {
    gradient: true,
  },
};
