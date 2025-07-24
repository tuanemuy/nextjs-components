import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProgressBarCircle } from "../../components/progressBar/ProgressBarCircle";

const meta = {
  title: "ProgressBar/ProgressBarCircle",
  component: ProgressBarCircle,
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
        href: "#",
      },
      {
        label: "Step 5",
        href: "#",
      },
    ],
    currentIndex: 1,
  },
} satisfies Meta<typeof ProgressBarCircle>;

export default meta;

type Story = StoryObj<typeof ProgressBarCircle>;

export const Default: Story = {};
