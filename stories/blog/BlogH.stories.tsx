import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BlogH } from "../../components/blog/BlogH";

const meta = {
  title: "Blog/BlogH",
  component: BlogH,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "From the blog",
    description: "Learn how to grow your business with out export advice.",
    posts: [
      {
        id: 1,
        title: "Boost your conversion rate",
        href: "#",
        description:
          "Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.",
        date: new Date("Mar 16, 2020"),
        category: { label: "Marketing", href: "#" },
        author: {
          name: "Michael Foster",
          role: "Co-Founder / CTO",
          href: "#",
          avatarUrl:
            "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
      },
      {
        id: 1,
        title: "Boost your conversion rate",
        href: "#",
        description:
          "Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.",
        date: new Date("Mar 16, 2020"),
        category: { label: "Marketing", href: "#" },
        author: {
          name: "Michael Foster",
          role: "Co-Founder / CTO",
          href: "#",
          avatarUrl:
            "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
      },
      {
        id: 1,
        title: "Boost your conversion rate",
        href: "#",
        description:
          "Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.",
        date: new Date("Mar 16, 2020"),
        category: { label: "Marketing", href: "#" },
        author: {
          name: "Michael Foster",
          role: "Co-Founder / CTO",
          href: "#",
          avatarUrl:
            "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
      },
    ],
  },
} satisfies Meta<typeof BlogH>;

export default meta;

type Story = StoryObj<typeof BlogH>;

export const Default: Story = {};

export const Centered: Story = {
  args: {
    align: "center",
  },
};
