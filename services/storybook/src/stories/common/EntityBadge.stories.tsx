import { EntityBadge } from "@liexp/ui/lib/components/Common/EntityBadge.js";
import { Box } from "@liexp/ui/lib/components/mui/index.js";
import { type Meta, type StoryObj } from "@storybook/react-vite";
import React from "react";

const meta: Meta<typeof EntityBadge> = {
  title: "Components/Common/EntityBadge",
  component: EntityBadge,
  parameters: {
    docs: {
      description: {
        component:
          "EntityBadge is the kind pill used on entity detail headers and browse-list cards (phase 3 HOM-2073, phase 5 HOM-2097, phase 6 HOM-2101). Filled kinds (Public, Image, Book, Documentary) use the header coral with on-header ink; the remaining kinds use a surface fill with a divider border. All variants resolve through the phase 1 token set, so light and dark both work; labels are text (not icon-only) per WCAG 2.1 AA.",
      },
    },
  },
  argTypes: {
    kind: {
      control: "select",
      options: [
        "Public",
        "Private",
        "Image",
        "Video",
        "Audio",
        "Document",
        "Book",
        "Documentary",
      ],
      description: "Badge kind.",
    },
    ariaLabel: {
      control: "text",
      description: "Accessible label override (defaults to the kind text).",
    },
  },
};

export default meta;

type Story = StoryObj<typeof EntityBadge>;

/** The new phase 6 collection badges (HOM-2101). */
export const Book: Story = {
  args: { kind: "Book" },
};

export const Documentary: Story = {
  args: { kind: "Documentary" },
};

/** All kinds side by side (filled vs surface-fill variants). */
export const AllKinds: Story = {
  render: (args) => (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
      {(
        [
          "Public",
          "Private",
          "Image",
          "Video",
          "Audio",
          "Document",
          "Book",
          "Documentary",
        ] as const
      ).map((kind) => (
        <EntityBadge key={kind} {...args} kind={kind} />
      ))}
    </Box>
  ),
  args: {},
};
