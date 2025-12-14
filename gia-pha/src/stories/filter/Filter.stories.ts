import type { Meta, StoryObj } from "@storybook/react"
import { fn } from "@storybook/test"
import { Filter } from './Filter'

const meta = {
	title: "Example/Test",
	component: Filter,
	parameters: {
		layout: "centered"
	},
	tags: ["autodocs"],
	argTypes: {
		backgroundColor: { control: "color" }
	},
	args: { onClick: fn() }
} satisfies Meta<typeof Filter>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
	args: {
		primary: true,
		label: "Button"
	}
}

export const Secondary: Story = {
	args: {
		label: "Button"
	}
}

export const Large: Story = {
	args: {
		size: "large",
		label: "Button"
	}
}

export const Small: Story = {
	args: {
		size: "small",
		label: "Button"
	}
}
