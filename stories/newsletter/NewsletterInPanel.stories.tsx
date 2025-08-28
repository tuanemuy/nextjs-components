import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NewsletterInPanel } from "../../components/newsletter/NewsletterInPanel";

const meta = {
  title: "Newsletter/NewsletterInPanel",
  component: NewsletterInPanel,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Want product news and updates? Sign up for our newsletter.",
    description:
      "Reprehenderit ad esse et non officia in nulla. Id proident tempor incididunt nostrud nulla et culpa.",
    note: 'We care about your data. Read our <a href="#" class="text-primary">privacy policy</a>.',
    form: {
      label: "Subscribe",
      onSubmit: () => {},
    },
  },
} satisfies Meta<typeof NewsletterInPanel>;

export default meta;

type Story = StoryObj<typeof NewsletterInPanel>;

export const Default: Story = {};

export const LeftAligned: Story = {
  args: {
    align: "left",
  },
};

export const Reverse: Story = {
  args: {
    color: "reverse",
  },
};
