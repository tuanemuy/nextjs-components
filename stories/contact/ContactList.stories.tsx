import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactList } from "../../components/contact/ContactList";
import {
  BugAntIcon,
  ChatBubbleLeftRightIcon,
  ComputerDesktopIcon,
} from "@heroicons/react/24/outline";

const meta = {
  title: "Contact/ContactList",
  component: ContactList,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    heading: "Our offices",
    description:
      "Varius facilisi mauris sed sit. Non sed et duis dui leo, vulputate id malesuada non. Cras aliquet purus dui laoreet diam sed lacus, fames.",
    contacts: [
      {
        name: "Sales support",
        description:
          "Ut cursus est ut amet. Lobortis eget egestas leo vitae eget porttitor risus blandit. Nunc a in lorem vel iaculis porttitor.",
        icon: ChatBubbleLeftRightIcon,
        link: {
          label: "Contact us",
          href: "#",
        },
      },
      {
        name: "Bug reports",
        description:
          "Expedita qui non ut quia ipsum voluptatum ipsam pariatur. Culpa vitae ipsum minus eius vero quo quibusdam.",
        icon: BugAntIcon,
        link: {
          label: "Report a bug",
          href: "#",
        },
      },
      {
        name: "Technical support",
        description:
          "Sint aut modi porro consequatur architecto commodi qui consequatur. Dignissimos adipisci minima.",
        icon: ComputerDesktopIcon,
        link: {
          label: "Join our Discord",
          href: "#",
        },
      },
    ],
  },
} satisfies Meta<typeof ContactList>;

export default meta;

type Story = StoryObj<typeof ContactList>;

export const Default: Story = {};
