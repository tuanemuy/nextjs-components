import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HeroWithAngledImage } from "../../components/hero/HeroWithAngledImage";

const meta = {
  title: "Hero/HeroWithAngledImage",
  component: HeroWithAngledImage,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    mainHeading: "Data to enrich your business",
    subHeading:
      "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat.",
    image:
      "https://images.unsplash.com/photo-1483389127117-b6a2102724ae?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=1587&amp;q=80",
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
} satisfies Meta<typeof HeroWithAngledImage>;

export default meta;

type Story = StoryObj<typeof HeroWithAngledImage>;

export const Default: Story = {};
