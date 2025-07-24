import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Pricing2WithExtra } from "../../components/pricing/Pricing2WithExtra";

const meta = {
  title: "Pricing/Pricing2WithExtra",
  component: Pricing2WithExtra,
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
          label: "Get started today",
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
        featured: false,
      },
      {
        name: "Enterprise",
        id: "tier-enterprise",
        link: {
          label: "Get started today",
          href: "#",
        },
        price: "$99",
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
        featured: true,
      },
    ],
    extra: {
      heading: "Discounted",
      description:
        "Dolor dolores repudiandae doloribus. Rerum sunt aut eum. Odit omnis non voluptatem sunt eos nostrum.",
      link: {
        label: "Buy discounted license",
        href: "#",
      },
    },
  },
} satisfies Meta<typeof Pricing2WithExtra>;

export default meta;

type Story = StoryObj<typeof Pricing2WithExtra>;

export const Default: Story = {};
