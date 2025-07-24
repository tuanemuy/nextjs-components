import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Feature } from "../../components/feature/Feature";
import {
  ArrowPathIcon,
  CloudArrowUpIcon,
  Cog6ToothIcon,
  FingerPrintIcon,
  LockClosedIcon,
  ServerIcon,
} from "@heroicons/react/20/solid";

const meta = {
  title: "Feature/Feature",
  component: Feature,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Deploy faster",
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
      {
        name: "Powerful API.",
        description:
          "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.",
        icon: Cog6ToothIcon,
      },
      {
        name: "Database backups.",
        description:
          "Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.",
        icon: ServerIcon,
      },
    ],
  },
} satisfies Meta<typeof Feature>;

export default meta;

type Story = StoryObj<typeof Feature>;

export const Default: Story = {};

export const AlignedLeft: Story = {
  args: {
    align: "left",
  },
};

export const WithScreenShot: Story = {
  args: {
    screenShot:
      "https://tailwindcss.com/plus-assets/img/component-images/project-app-screenshot.png",
  },
};

export const InlinedFeature: Story = {
  args: {
    inlinedFeature: true,
  },
};

export const TwoColumns: Story = {
  args: {
    columns: 2,
    features: [
      {
        name: "Push to deploy.",
        description:
          "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate blanditiis ratione.",
        icon: CloudArrowUpIcon,
        link: {
          label: "Learn more",
          href: "#",
        },
      },
      {
        name: "SSL certificates.",
        description:
          "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.",
        icon: LockClosedIcon,
        link: {
          label: "Learn more",
          href: "#",
        },
      },
      {
        name: "Simple queues",
        description:
          "Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.",
        icon: ArrowPathIcon,
        link: {
          label: "Learn more",
          href: "#",
        },
      },
      {
        name: "Database backups.",
        description:
          "Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.",
        icon: ServerIcon,
        link: {
          label: "Learn more",
          href: "#",
        },
      },
    ],
  },
};

export const LgIcons: Story = {
  args: {
    columns: 2,
    iconSize: "lg",
    features: [
      {
        name: "Push to deploy.",
        description:
          "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate blanditiis ratione.",
        icon: CloudArrowUpIcon,
        link: {
          label: "Learn more",
          href: "#",
        },
      },
      {
        name: "SSL certificates.",
        description:
          "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.",
        icon: LockClosedIcon,
        link: {
          label: "Learn more",
          href: "#",
        },
      },
      {
        name: "Simple queues",
        description:
          "Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.",
        icon: ArrowPathIcon,
        link: {
          label: "Learn more",
          href: "#",
        },
      },
      {
        name: "Database backups.",
        description:
          "Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.",
        icon: ServerIcon,
        link: {
          label: "Learn more",
          href: "#",
        },
      },
    ],
  },
};
