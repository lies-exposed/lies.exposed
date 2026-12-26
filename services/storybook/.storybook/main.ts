import type { ViteFinal } from "@storybook/builder-vite";
import { defineMain } from "@storybook/react-vite/node";

const viteFinal: ViteFinal = async (config, { configType }) => {
  const { mergeConfig } = await import("vite");

  if (configType === "DEVELOPMENT") {
    const current = config.server?.allowedHosts;
    // Vite allows a string, an array, or `true`; normalise to an array.
    config.server!.allowedHosts = Array.isArray(current)
      ? [...current, "storybook.liexp.dev"]
      : current
        ? [String(current), "storybook.liexp.dev"]
        : ["storybook.liexp.dev"];
  }

  const finalConfig = mergeConfig(config, {
    optimizeDeps: {
      entries: ["@liexp/core", "@liexp/shared", "@liexp/ui"],
    },
  });

  return finalConfig;
};

const config = defineMain({
  addons: ["@storybook/addon-links", "@storybook/addon-docs"],

  features: {
    legacyDecoratorFileOrder: true,
  },
  stories: [
    {
      directory: "../src",
      files: "**/*.@(mdx|stories.@(mdx|js|jsx|mjs|ts|tsx))",
    },
  ],
  framework: "@storybook/react-vite",
  core: {
    builder: "@storybook/builder-vite",
    disableTelemetry: true,
  },
  typescript: {
    check: true,
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      propFilter: (prop) =>
        prop.parent ? !prop.parent.fileName.includes("node_modules") : true,
    },
  },
  viteFinal,
});

export default config;
