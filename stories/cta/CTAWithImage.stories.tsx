import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CTAWithImage } from "../../components/cta/CTAWithImage";

const meta = {
  title: "CTA/CTAWithImage",
  component: CTAWithImage,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "We’re here to help",
    subHeading: "Award winning support",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et, egestas tempus tellus etiam sed. Quam a scelerisque amet ullamcorper eu enim et fermentum, augue. Aliquet amet volutpat quisque ut interdum tincidunt duis.",
    link: {
      label: "Visit the help center",
      href: "#",
    },
    image:
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1152&h=842&q=80",
  },
} satisfies Meta<typeof CTAWithImage>;

export default meta;

type Story = StoryObj<typeof CTAWithImage>;

export const Default: Story = {};
