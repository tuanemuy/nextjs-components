import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FAQsGrid } from "../../components/faqs/FAQsGrid";

const meta = {
  title: "FAQs/FAQsGrid",
  component: FAQsGrid,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Frequently Asked Questions",
    description:
      "Have a different question and can’t find the answer you’re looking for? Reach out to our support team by sending us an email and we’ll get back to you as soon as we can.",
    faqs: [
      {
        q: "What's the best thing about Switzerland?",
        a: "I don't know, but the flag is a big plus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cupiditate laboriosam fugiat.",
      },
      {
        q: "What's the best thing about Switzerland?",
        a: "I don't know, but the flag is a big plus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cupiditate laboriosam fugiat.",
      },
      {
        q: "What's the best thing about Switzerland?",
        a: "I don't know, but the flag is a big plus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cupiditate laboriosam fugiat.",
      },
      {
        q: "What's the best thing about Switzerland?",
        a: "I don't know, but the flag is a big plus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cupiditate laboriosam fugiat.",
      },
      {
        q: "What's the best thing about Switzerland?",
        a: "I don't know, but the flag is a big plus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cupiditate laboriosam fugiat.",
      },
    ],
  },
} satisfies Meta<typeof FAQsGrid>;

export default meta;

type Story = StoryObj<typeof FAQsGrid>;

export const Default: Story = {};

export const Centered: Story = {
  args: {
    align: "center",
  },
};
