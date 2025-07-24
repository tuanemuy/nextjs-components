import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatureScreenShot } from "../../components/feature/FeatureScreenShot";

const meta = {
  title: "Feature/FeatureScreenShot",
  component: FeatureScreenShot,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    catchphrase: "Everything you need to deploy your app",
    screenShot:
      "https://tailwindcss.com/plus-assets/img/component-images/project-app-screenshot.png",
  },
} satisfies Meta<typeof FeatureScreenShot>;

export default meta;

type Story = StoryObj<typeof FeatureScreenShot>;

export const Default: Story = {};
