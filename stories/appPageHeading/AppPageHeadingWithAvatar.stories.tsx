import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AppPageHeadingWithAvatar } from "../../components/appPageHeading/AppPageHeadingWithAvatar";

const meta = {
  title: "AppPageHeading/AppPageHeadingWithAvatar",
  component: AppPageHeadingWithAvatar,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    name: "Ricardo Cooper",
    description: "Applied for Front End Developer on August 25, 2020",
    avatarUrl:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&amp;auto=format&amp;fit=facearea&amp;facepad=8&amp;w=1024&amp;h=1024&amp;q=80",
    actions: [
      {
        label: "Disqualify",
        onClick: () => {},
        variant: "outline",
      },
      {
        label: "Advance to offer",
        onClick: () => {},
        variant: "primary",
      },
    ],
  },
} satisfies Meta<typeof AppPageHeadingWithAvatar>;

export default meta;

type Story = StoryObj<typeof AppPageHeadingWithAvatar>;

export const Default: Story = {};
