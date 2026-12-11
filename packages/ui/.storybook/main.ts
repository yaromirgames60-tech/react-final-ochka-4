import type { StorybookConfig } from "@storybook/react-vite";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { defineMain } from '@storybook/react-vite/node'

export default defineMain({
  stories: ["../src/stories/*.mdx", "../src/stories/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [getAbsolutePath("@storybook/addon-vitest"), getAbsolutePath("@storybook/addon-a11y"), getAbsolutePath("@storybook/addon-docs")],
  framework: getAbsolutePath("@storybook/react-vite"),
  features: {
    sidebarOnboardingChecklist: false,
    outline: false,
    menuOnboardingChecklist: false,
    backgrounds: false,
    // docgenServer: false,
  },
  // typescript: {
  //   reactDocgen: 'react-docgen-typescript',
  // }
})

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that are set up within a monorepo.
 */
function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
