import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LogoCloud } from "../../components/logoCloud/LogoCloud";

const meta = {
  title: "LogoCloud/LogoCloud",
  component: LogoCloud,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Trusted by thousands of companies",
    logos: [
      {
        name: "Transistor",
        url: "https://tailwindcss.com/plus-assets/img/logos/158x48/transistor-logo-gray-900.svg",
      },
      {
        name: "Reform",
        url: "https://tailwindcss.com/plus-assets/img/logos/158x48/reform-logo-gray-900.svg",
      },
      {
        name: "Tuple",
        url: "https://tailwindcss.com/plus-assets/img/logos/158x48/tuple-logo-gray-900.svg",
      },
      {
        name: "SavvyCal",
        url: "https://tailwindcss.com/plus-assets/img/logos/158x48/savvycal-logo-gray-900.svg",
      },
      {
        name: "Statamic",
        url: "https://tailwindcss.com/plus-assets/img/logos/158x48/statamic-logo-gray-900.svg",
      },
    ],
  },
} satisfies Meta<typeof LogoCloud>;

export default meta;

type Story = StoryObj<typeof LogoCloud>;

export const Default: Story = {};

export const Square: Story = {
  args: {
    aspectRatio: "square",
  },
};
