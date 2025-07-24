import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatureOffset } from "../../components/feature/FeatureOffset";
import {
  ArrowPathIcon,
  CloudArrowUpIcon,
  FingerPrintIcon,
  LockClosedIcon,
} from "@heroicons/react/20/solid";

const meta = {
  title: "Feature/FeatureOffset",
  component: FeatureOffset,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    catchphrase: "Stay on top of customer support",
    overview: "",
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
        name: "Simple queues",
        description:
          "Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.",
        icon: ArrowPathIcon,
      },
      {
        name: "Advanced security.",
        description:
          "Lorem ipsum, dolor sit amet consectetur adipisicing elit aute id magna.",
        icon: FingerPrintIcon,
      },
    ],
  },
} satisfies Meta<typeof FeatureOffset>;

export default meta;

type Story = StoryObj<typeof FeatureOffset>;

export const Default: Story = {};

export const InlinedFeature: Story = {
  args: {
    iconSize: "md",
    inlinedFeature: true,
  },
};

export const MdIcons: Story = {
  args: {
    iconSize: "md",
  },
};
