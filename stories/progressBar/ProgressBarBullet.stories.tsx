import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProgressBarBullet } from "../../components/progressBar/ProgressBarBullet";

const meta = {
  title: "ProgressBar/ProgressBarBullet",
  component: ProgressBarBullet,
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
} satisfies Meta<typeof ProgressBarBullet>;

export default meta;

type Story = StoryObj<typeof ProgressBarBullet>;

export const Default: Story = {};
