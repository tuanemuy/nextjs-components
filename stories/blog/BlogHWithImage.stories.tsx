import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BlogHWithImage } from "../../components/blog/BlogHWithImage";

const meta = {
  title: "Blog/BlogHWithImage",
  component: BlogHWithImage,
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
        thumbnailUrl:
          "https://images.unsplash.com/photo-1496128858413-b36217c2ce36?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=3603&amp;q=80",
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
        thumbnailUrl:
          "https://images.unsplash.com/photo-1496128858413-b36217c2ce36?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=3603&amp;q=80",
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
        thumbnailUrl:
          "https://images.unsplash.com/photo-1496128858413-b36217c2ce36?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=3603&amp;q=80",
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
} satisfies Meta<typeof BlogHWithImage>;

export default meta;

type Story = StoryObj<typeof BlogHWithImage>;

export const Default: Story = {};

export const Centered: Story = {
  args: {
    align: "center",
  },
};
