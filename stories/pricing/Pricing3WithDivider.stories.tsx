import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Pricing3WithDivider } from "../../components/pricing/Pricing3WithDivider";

const meta = {
  title: "Pricing/Pricing3WithDivider",
  component: Pricing3WithDivider,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Pricing",
    catchphrase: "Choose the right plan for you",
    description:
      "Choose an affordable plan that’s packed with the best features for engaging your audience, creating customer loyalty, and driving sales.",
    tiers: [
      {
        name: "Hobby",
        id: "tier-hobby",
        link: {
          label: "Buy plan",
          href: "#",
        },
        price: "$29",
        period: "month",
        description:
          "The perfect plan if you're just getting started with our product.",
        features: [
          "25 products",
          "Up to 10,000 subscribers",
          "Advanced analytics",
          "24-hour support response time",
        ],
      },
      {
        name: "Enterprise",
        id: "tier-enterprise",
        link: {
          label: "Buy plan",
          href: "#",
        },
        price: "$49",
        period: "month",
        description: "Dedicated support and infrastructure for your company.",
        features: [
          "Unlimited products",
          "Unlimited subscribers",
          "Advanced analytics",
          "Dedicated support representative",
          "Marketing automations",
          "Custom integrations",
        ],
      },
      {
        name: "Enterprise",
        id: "tier-enterprise",
        link: {
          label: "Buy plan",
          href: "#",
        },
        price: "$99",
        period: "month",
        description: "Dedicated support and infrastructure for your company.",
        features: [
          "Unlimited products",
          "Unlimited subscribers",
          "Advanced analytics",
          "1-hour, dedicated support response time",
          "Marketing automations",
        ],
      },
    ],
  },
} satisfies Meta<typeof Pricing3WithDivider>;

export default meta;

type Story = StoryObj<typeof Pricing3WithDivider>;

export const Default: Story = {};
