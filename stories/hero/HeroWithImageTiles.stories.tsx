import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HeroWithImageTiles } from "../../components/hero/HeroWithImageTiles";

const meta = {
  title: "Hero/HeroWithImageTiles",
  component: HeroWithImageTiles,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    mainHeading: "Data to enrich your business",
    subHeading:
      "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat.",
    images: [
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;h=528&amp;q=80",
      "https://images.unsplash.com/photo-1485217988980-11786ced9454?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;h=528&amp;q=80",
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;crop=focalpoint&amp;fp-x=.4&amp;w=396&amp;h=528&amp;q=80",
      "https://images.unsplash.com/photo-1670272504528-790c24957dda?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;crop=left&amp;w=400&amp;h=528&amp;q=80",
      "https://images.unsplash.com/photo-1670272505284-8faba1c31f7d?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;h=528&amp;q=80",
    ],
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
} satisfies Meta<typeof HeroWithImageTiles>;

export default meta;

type Story = StoryObj<typeof HeroWithImageTiles>;

export const Default: Story = {};
