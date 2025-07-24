import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FAQsAccordion } from "../../components/faqs/FAQsAccordion";

const meta = {
  title: "FAQs/FAQsAccordion",
  component: FAQsAccordion,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Frequently Asked Questions",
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
} satisfies Meta<typeof FAQsAccordion>;

export default meta;

type Story = StoryObj<typeof FAQsAccordion>;

export const Default: Story = {};
