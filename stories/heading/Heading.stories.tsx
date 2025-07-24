import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Heading } from "../../components/heading/Heading";

const meta = {
  title: "Heading/Heading",
  component: Heading,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    main: "Support center",
    sub: "Get the help you need",
    overview:
      "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat fugiat.",
  },
} satisfies Meta<typeof Heading>;

export default meta;

type Story = StoryObj<typeof Heading>;

export const Default: Story = {};

export const Centered: Story = {
  args: {
    align: "center",
  },
};

export const RightAligned: Story = {
  args: {
    align: "right",
  },
};
