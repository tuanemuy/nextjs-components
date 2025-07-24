import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProgressBarPanel } from "../../components/progressBar/ProgressBarPanel";

const meta = {
  title: "ProgressBar/ProgressBarPanel",
  component: ProgressBarPanel,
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
        href: "#",
      },
      {
        label: "Step 3",
        onClick: () => {},
      },
    ],
    currentIndex: 1,
  },
} satisfies Meta<typeof ProgressBarPanel>;

export default meta;

type Story = StoryObj<typeof ProgressBarPanel>;

export const Default: Story = {};
