import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatureWithScreenShotPanel } from "../../components/feature/FeatureWithScreenShotPanel";
import {
  CloudArrowUpIcon,
  LockClosedIcon,
  ServerIcon,
} from "@heroicons/react/20/solid";

const meta = {
  title: "Feature/FeatureWithScreenShotPanel",
  component: FeatureWithScreenShotPanel,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Deploy falster",
    catchphrase: "A better workflow",
    overview:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate blanditiis ratione.",
    features: [
      {
        name: "Push to deploy.",
        description:
          "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate blanditiis ratione.",
        icon: CloudArrowUpIcon,
      },
      {
        name: "SSL certificates.",
        description:
          "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.",
        icon: LockClosedIcon,
      },
      {
        name: "Database backups.",
        description:
          "Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.",
        icon: ServerIcon,
      },
    ],
    screenShot:
      "https://tailwindcss.com/plus-assets/img/component-images/project-app-screenshot.png",
  },
} satisfies Meta<typeof FeatureWithScreenShotPanel>;

export default meta;

type Story = StoryObj<typeof FeatureWithScreenShotPanel>;

export const Default: Story = {};

export const Reverse: Story = {
  args: {
    reverse: true,
  },
};
