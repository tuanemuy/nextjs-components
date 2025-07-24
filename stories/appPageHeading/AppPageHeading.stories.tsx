import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AppPageHeading } from "../../components/appPageHeading/AppPageHeading";

const meta = {
  title: "AppPageHeading/AppPageHeading",
  component: AppPageHeading,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    title: "Back End Developer",
    returnTo: "#",
    breadcrumbs: [
      { label: "Jobs", href: "#" },
      { label: "Engineering", href: "#" },
      { label: "Back End Developer", href: "#" },
    ],
    actions: [
      {
        label: "Edit",
        onClick: () => {},
        variant: "outline",
      },
      {
        label: "Publish",
        onClick: () => {},
        variant: "primary",
      },
    ],
  },
} satisfies Meta<typeof AppPageHeading>;

export default meta;

type Story = StoryObj<typeof AppPageHeading>;

export const Default: Story = {};
