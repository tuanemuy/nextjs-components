import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Pricing1 } from "../../components/pricing/Pricing1";

const meta = {
  title: "Pricing/Pricing1",
  component: Pricing1,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Simple no-tricks pricing",
    catchphrase: "Choose the right plan for you",
    description:
      "Distinctio et nulla eum soluta et neque labore quibusdam. Saepe et quasi iusto modi velit ut non voluptas in. Explicabo id ut laborum.",
    pricing: {
      name: "Lifetime membership",
      description:
        "Lorem ipsum dolor sit amet consect etur adipisicing elit. Itaque amet indis perferendis blanditiis repellendus etur quidem assumenda.",
      price: "$349",
      features: [
        "Private forum access",
        "Entry to annual conference",
        "Member resources",
        "Official member t-shirt",
      ],
      leading: "Pay once, own it forever",
      trailing: "USD",
      link: {
        label: "Get access",
        href: "#",
      },
      note: "Invoices and receipts available for easy company reimbursement",
    },
  },
} satisfies Meta<typeof Pricing1>;

export default meta;

type Story = StoryObj<typeof Pricing1>;

export const Default: Story = {};

export const LeftAligned: Story = {
  args: {
    align: "left",
  },
};
