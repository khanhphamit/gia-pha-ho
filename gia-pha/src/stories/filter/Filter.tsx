import React from "react"
import "./filter.scss"

interface ButtonProps {
	primary?: boolean
	backgroundColor?: string
	size?: "small" | "medium" | "large"
	label: string
	onClick?: () => void
}

export const Filter = ({ primary = false, size = "medium", backgroundColor, label, onClick, ...props }: ButtonProps) => {
	const mode = primary ? "storybook-button--primary" : "storybook-button--secondary"
	return (
		<button
			type="button"
			className={["storybook-button", `storybook-button--${size}`, mode].join(" ")}
			style={{ backgroundColor }}
            onClick={onClick}
			{...props}
		>
			{label}
		</button>
	)
}
