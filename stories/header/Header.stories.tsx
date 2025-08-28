import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Header } from "../../components/header/Header";

const meta = {
  title: "Header/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    icon: {
      name: "Your Company",
      href: "/",
      component: (
        <img
          alt="Your Company Logo"
          src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&amp;shade=600"
          className="h-8 w-auto"
        />
      ),
    },
    navigations: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Jobs", href: "#" },
      { label: "Press", href: "#" },
    ],
    trailing: (
      <a
        href="/#"
        className="text-base lg:text-sm font-semibold text-foreground"
      >
        Log in <span aria-hidden>→</span>
      </a>
    ),
  },
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {};

export const PrimaryColor: Story = {
  args: {
    icon: {
      name: "Your Company",
      href: "/",
      component: (
        <img
          alt="Your Company Logo"
          src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=white"
          className="h-8 w-auto"
        />
      ),
    },
    trailing: (
      <a
        href="/#"
        className="text-base lg:text-sm font-semibold text-foreground lg:text-primary-foreground"
      >
        Log in <span aria-hidden>→</span>
      </a>
    ),
    color: "primary",
  },
};

export const LeftAligned: Story = {
  args: {
    align: "left",
  },
};

export const RightAligned: Story = {
  args: {
    align: "right",
  },
};

export const Border: Story = {
  args: {
    border: "solid",
  },
};
