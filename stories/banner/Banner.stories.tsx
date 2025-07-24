import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Banner } from "../../components/banner/Banner";

const meta = {
  title: "Banner/Banner",
  component: Banner,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    text: (
      <>
        <strong className="font-semibold">GeneriCon 2023</strong>
        <svg
          viewBox="0 0 2 2"
          aria-hidden={true}
          className="mx-2 inline w-0.5 fill-current"
        >
          <circle r="1" cx="1" cy="1" />
        </svg>
        Join us in Denver from June 7 – 9 to see what’s coming next&nbsp;
        <span aria-hidden={true}>→</span>
      </>
    ),
    href: "#",
  },
} satisfies Meta<typeof Banner>;

export default meta;

type Story = StoryObj<typeof Banner>;

export const Default: Story = {};

export const OnPrimary: Story = {
  args: {
    color: "primary",
  },
};

export const OnDark: Story = {
  args: {
    color: "dark",
  },
};

export const OnGrow: Story = {
  args: {
    color: "glow",
  },
};

export const LeftAligned: Story = {
  args: {
    align: "left",
  },
};

export const BottomPosition: Story = {
  args: {
    position: "bottom",
  },
};

export const Floating: Story = {
  args: {
    position: "float",
  },
};
