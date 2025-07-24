import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactGrid } from "../../components/contact/ContactGrid";

const meta = {
  title: "Contact/ContactGrid",
  component: ContactGrid,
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
        name: "Los Angeles",
        description: "4556 Brendan Ferry<br/>Los Angeles, CA 90210",
      },
      {
        name: "Los Angeles",
        description: "4556 Brendan Ferry<br/>Los Angeles, CA 90210",
      },
      {
        name: "Los Angeles",
        description: "4556 Brendan Ferry<br/>Los Angeles, CA 90210",
      },
      {
        name: "Los Angeles",
        description: "4556 Brendan Ferry<br/>Los Angeles, CA 90210",
      },
    ],
  },
} satisfies Meta<typeof ContactGrid>;

export default meta;

type Story = StoryObj<typeof ContactGrid>;

export const Default: Story = {};
