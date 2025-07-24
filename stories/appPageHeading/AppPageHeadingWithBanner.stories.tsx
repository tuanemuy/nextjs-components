import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AppPageHeadingWithBanner } from "../../components/appPageHeading/AppPageHeadingWithBanner";

const meta = {
  title: "AppPageHeading/AppPageHeadingWithBanner",
  component: AppPageHeadingWithBanner,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    name: "Ricardo Cooper",
    description: "Applied for Front End Developer on August 25, 2020",
    avatarUrl:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&amp;auto=format&amp;fit=facearea&amp;facepad=8&amp;w=1024&amp;h=1024&amp;q=80",
    bannerUrl:
      "https://images.unsplash.com/photo-1444628838545-ac4016a5418a?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&amp;ixlib=rb-1.2.1&amp;auto=format&amp;fit=crop&amp;w=1950&amp;q=80",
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
} satisfies Meta<typeof AppPageHeadingWithBanner>;

export default meta;

type Story = StoryObj<typeof AppPageHeadingWithBanner>;

export const Default: Story = {};
