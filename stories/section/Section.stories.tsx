import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Section } from "../../components/section/Section";
import { Heading } from "../../components/heading/Heading";

const meta = {
  title: "Section/Section",
  component: Section,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    padding: "md",
    color: "default",
    children: (
      <Heading
        main="Support center"
        sub="Get the help you need"
        overview="Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat fugiat."
      />
    ),
  },
} satisfies Meta<typeof Section>;

export default meta;

type Story = StoryObj<typeof Section>;

export const Default: Story = {};

export const Tight: Story = {
  args: {
    padding: "sm",
  },
};

export const Relaxed: Story = {
  args: {
    padding: "lg",
  },
};

export const Reverse: Story = {
  args: {
    color: "reverse",
  },
};

export const OnPrimary: Story = {
  args: {
    color: "primary",
  },
};

export const Follow: Story = {
  args: {
    follow: true,
  },
};

export const BackgroundImage: Story = {
  args: {
    padding: "lg",
    backgroundImage:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2830&q=80&blend=111827&sat=-100&exp=15&blend-mode=multiply",
  },
};
