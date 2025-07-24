import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProgressBarBulletWithText } from "../../components/progressBar/ProgressBarBulletWithText";

const meta = {
  title: "ProgressBar/ProgressBarBulletWithText",
  component: ProgressBarBulletWithText,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    steps: [
      {
        label: "Step 1",
        href: "#",
      },
      {
        label: "Step 2",
      },
      {
        label: "Step 3",
        onClick: () => {},
      },
      {
        label: "Step 4",
      },
    ],
    currentIndex: 1,
  },
} satisfies Meta<typeof ProgressBarBulletWithText>;

export default meta;

type Story = StoryObj<typeof ProgressBarBulletWithText>;

export const Default: Story = {};
