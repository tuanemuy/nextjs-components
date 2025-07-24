import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Newsletter } from "../../components/newsletter/Newsletter";

const meta = {
  title: "Newsletter/Newsletter",
  component: Newsletter,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Want product news and updates? Sign up for our newsletter.",
    note: 'We care about your data. Read our <a href="#" class="text-primary">privacy policy</a>.',
    form: {
      label: "Subscribe",
      onSubmit: () => {},
    },
  },
} satisfies Meta<typeof Newsletter>;

export default meta;

type Story = StoryObj<typeof Newsletter>;

export const Default: Story = {};

export const OnPrimary: Story = {
  args: {
    className: "bg-primary text-primary-foreground",
    color: "primary",
    note: 'We care about your data. Read our <a href="#">privacy policy</a>.',
  },
};
