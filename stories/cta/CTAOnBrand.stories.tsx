import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CTAOnBrand } from "../../components/cta/CTAOnBrand";

const meta = {
  title: "CTA/CTAOnBrand",
  component: CTAOnBrand,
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
} satisfies Meta<typeof CTAOnBrand>;

export default meta;

type Story = StoryObj<typeof CTAOnBrand>;

export const Default: Story = {};

export const Centered: Story = {
  args: {
    align: "center",
  },
};
