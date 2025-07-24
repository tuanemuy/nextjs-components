import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Pricing3WithLogos } from "../../components/pricing/Pricing3WithLogos";

const meta = {
  title: "Pricing/Pricing3WithLogos",
  component: Pricing3WithLogos,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Pricing that grows with your team size",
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
        unit: "USD",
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
        unit: "USD",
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
        unit: "USD",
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
    logos: [
      {
        src: "https://tailwindcss.com/plus-assets/img/logos/158x48/transistor-logo-white.svg",
        alt: "Transistor",
      },
      {
        src: "https://tailwindcss.com/plus-assets/img/logos/158x48/laravel-logo-white.svg",
        alt: "Laravel",
      },
      {
        src: "https://tailwindcss.com/plus-assets/img/logos/158x48/tuple-logo-white.svg",
        alt: "Tuple",
      },
      {
        src: "https://tailwindcss.com/plus-assets/img/logos/158x48/savvycal-logo-white.svg",
        alt: "SavvyCal",
      },
      {
        src: "https://tailwindcss.com/plus-assets/img/logos/158x48/statamic-logo-white.svg",
        alt: "Statamic",
      },
    ],
  },
} satisfies Meta<typeof Pricing3WithLogos>;

export default meta;

type Story = StoryObj<typeof Pricing3WithLogos>;

export const Default: Story = {};

export const Cntered: Story = {
  args: {
    align: "center",
  },
};
