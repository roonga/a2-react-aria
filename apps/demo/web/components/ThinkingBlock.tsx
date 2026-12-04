import { useState } from "react"

interface ThinkingBlockProps {
	readonly text: string
}

export function ThinkingBlock({ text }: ThinkingBlockProps) {
	const [open, setOpen] = useState(false)
	return (
		<details
			open={open}
			onToggle={(e) => setOpen(e.currentTarget.open)}
			className="mb-2 rounded-md border border-(--color-border) bg-(--color-background-muted) text-xs"
		>
			<summary className="flex cursor-pointer list-none items-center gap-1.5 px-3 py-1.5 font-medium text-(--color-text-muted) select-none">
				<span>{open ? "▾" : "▸"}</span>
				<span>Thinking</span>
			</summary>
			<p className="px-3 pt-1 pb-2 leading-relaxed whitespace-pre-wrap text-(--color-text) italic">{text.trim()}</p>
		</details>
	)
}
