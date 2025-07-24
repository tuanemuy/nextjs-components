import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProgressBarSimple } from "../../components/progressBar/ProgressBarSimple";

const meta = {
  title: "ProgressBar/ProgressBarSimple",
  component: ProgressBarSimple,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    steps: [
      {
        label: "Step 1",
        message: "Progressing...",
      },
      {
        label: "Step 2",
        message: "Progressing...",
      },
      {
        label: "Step 3",
        message: "Progressing...",
      },
      {
        label: "Step 4",
        message: "Progressing...",
      },
    ],
    currentIndex: 2,
  },
} satisfies Meta<typeof ProgressBarSimple>;

export default meta;

type Story = StoryObj<typeof ProgressBarSimple>;

export const Default: Story = {};
