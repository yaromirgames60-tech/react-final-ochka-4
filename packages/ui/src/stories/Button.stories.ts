import { fn } from "storybook/test";

import preview from '../../.storybook/preview';
import { Button } from "../components/button/Button";

const meta = preview.meta({
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
  args: {
    onClick: fn(),
    label: "Button",
  },
})

export const Primary = meta.story({
  args: {
    kind: "primary",
  },
})

export const PrimaryLarge = meta.story({
  args: {
    kind: "primary",
    size: "large",
  },
})

export const Outlined = meta.story({
  args: {
    kind: "outlined",
  },
})

export const OutlinedLarge = meta.story({
  args: {
    kind: "outlined",
    size: "large",
  },
})

/** Danger и DangerLarge оставляю на КТ */
