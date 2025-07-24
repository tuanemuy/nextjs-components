import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HeroSimple } from "../../components/hero/HeroSimple";

const meta = {
  title: "Hero/HeroSimple",
  component: HeroSimple,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    mainHeading: "Data to enrich your online business",
    subHeading:
      "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat.",
    leading: (
      <a href="/">
        <span className="sr-only">Your Company</span>
        <img
          alt=""
          src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?shade=600"
          className="h-8 w-auto"
        />
      </a>
    ),
    trailing: (
      <a href="/" className="text-sm/6 font-semibold text-muted-foreground">
        Log in <span aria-hidden="true">&rarr;</span>
      </a>
    ),
    mainLink: {
      label: "Get started",
      href: "#",
    },
    subLink: {
      label: "Learn more →",
      href: "#",
    },
    announcement: {
      label: "Announcing our next round of funding.",
      href: "#",
    },
    navigations: [
      { label: "product", href: "#" },
      { label: "features", href: "#" },
      { label: "marketplace", href: "#" },
      { label: "company", href: "#" },
    ],
  },
} satisfies Meta<typeof HeroSimple>;

export default meta;

type Story = StoryObj<typeof HeroSimple>;

export const Default: Story = {};

export const AlignedLeft: Story = {
  args: {
    align: "left",
  },
};

export const BackgroundImage: Story = {
  args: {
    backgroundImage:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=2830&amp;q=80&amp;blend=111827&amp;sat=-100&amp;exp=15&amp;blend-mode=multiply",
  },
};
