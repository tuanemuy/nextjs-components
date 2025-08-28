import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatureInPanel } from "../../components/feature/FeatureInPanel";
import {
  CloudArrowUpIcon,
  LockClosedIcon,
  ServerIcon,
} from "@heroicons/react/20/solid";

const meta = {
  title: "Feature/FeatureInPanel",
  component: FeatureInPanel,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    catchphrase: "Stay on top of customer support",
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
      "https://tailwindcss.com/plus-assets/img/component-images/dark-project-app-screenshot.png",
  },
} satisfies Meta<typeof FeatureInPanel>;

export default meta;

type Story = StoryObj<typeof FeatureInPanel>;

export const Default: Story = {};

export const Reverse: Story = {
  args: {
    reverse: true,
  },
};

export const ReverseColor: Story = {
  args: {
    color: "reverse",
  },
};
