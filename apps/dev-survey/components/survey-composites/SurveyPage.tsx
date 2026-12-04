import type { ReactNode } from "react"

interface SurveyPageProps {
	title: string
	description?: string
	children?: ReactNode
}

export function SurveyPage({ title, description, children }: SurveyPageProps) {
	return (
		<div className="rounded-xl border border-(--color-border) bg-(--color-surface) p-6 shadow-sm">
			<h2 className="mb-1 text-xl font-semibold text-(--color-text)">{title}</h2>
			{description && <p className="mb-4 text-sm text-(--color-text-muted)">{description}</p>}
			<div className="space-y-5">{children}</div>
		</div>
	)
}
