import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BannerPrivacyNotice } from "../../components/banner/BannerPrivacyNotice";

const meta = {
  title: "Banner/BannerPrivacyNotice",
  component: BannerPrivacyNotice,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    text: (
      <>
        This website uses cookies to supplement a balanced diet and provide a
        much deserved reward to the senses after consuming bland but nutritious
        meals. Accepting our cookies is optional but recommended, as they are
        delicious. See our&nbsp;
        <a
          href="/privacy-policy"
          className="text-sm font-semibold text-primary"
        >
          cookie policy
        </a>
        .
      </>
    ),
  },
} satisfies Meta<typeof BannerPrivacyNotice>;

export default meta;

type Story = StoryObj<typeof BannerPrivacyNotice>;

export const Default: Story = {};

export const AlignCenter: Story = {
  args: {
    position: "center",
  },
};

export const AlignLeft: Story = {
  args: {
    position: "left",
  },
};

export const FullWidth: Story = {
  args: {
    fullWidth: true,
  },
};
