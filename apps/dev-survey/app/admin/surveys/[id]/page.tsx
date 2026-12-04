"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { adminApi, type Step, type SurveyDetail } from "@/hooks/useAdminData"

export default function SurveyDetailPage() {
	const { id } = useParams<{ id: string }>()
	const [survey, setSurvey] = useState<SurveyDetail | null>(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)
	const [editingTitle, setEditingTitle] = useState(false)
	const [titleDraft, setTitleDraft] = useState("")
	const [addingStep, setAddingStep] = useState(false)
	const [newSlug, setNewSlug] = useState("")
	const [newStepTitle, setNewStepTitle] = useState("")
	const dragRef = useRef<number | null>(null)

	function load() {
		setLoading(true)
		adminApi
			.getSurvey(id)
			.then((s) => {
				setSurvey(s)
				setTitleDraft(s.title)
			})
			.catch((e: unknown) => setError(e instanceof Error ? e.message : "Failed to load"))
			.finally(() => setLoading(false))
	}

	useEffect(load, [id])

	async function saveTitle() {
		if (!survey || titleDraft.trim() === survey.title) {
			setEditingTitle(false)
			return
		}
		try {
			const updated = await adminApi.updateSurvey(id, { title: titleDraft.trim() })
			setSurvey((s) => (s ? { ...s, title: updated.title } : s))
			setEditingTitle(false)
		} catch (e: unknown) {
			setError(e instanceof Error ? e.message : "Failed to save")
		}
	}

	async function handlePublish() {
		if (!survey) return
		try {
			const updated = await adminApi.publishSurvey(id)
			setSurvey((s) => (s ? { ...s, status: updated.status } : s))
		} catch (e: unknown) {
			setError(e instanceof Error ? e.message : "Failed to update")
		}
	}

	async function handleAddStep(e: React.FormEvent) {
		e.preventDefault()
		if (!newSlug.trim() || !newStepTitle.trim()) return
		try {
			await adminApi.createStep(id, { slug: newSlug.trim(), title: newStepTitle.trim(), nodes: [] })
			setNewSlug("")
			setNewStepTitle("")
			setAddingStep(false)
			load()
		} catch (e: unknown) {
			setError(e instanceof Error ? e.message : "Failed to create step")
		}
	}

	async function handleDeleteStep(stepId: string, title: string) {
		if (!confirm(`Delete step "${title}"?`)) return
		try {
			await adminApi.deleteStep(id, stepId)
			load()
		} catch (e: unknown) {
			setError(e instanceof Error ? e.message : "Failed to delete step")
		}
	}

	function handleDragStart(index: number) {
		dragRef.current = index
	}

	function handleDragOver(e: React.DragEvent, index: number) {
		e.preventDefault()
		if (dragRef.current === null || dragRef.current === index || !survey) return
		const steps = [...survey.steps]
		const [moved] = steps.splice(dragRef.current, 1)
		steps.splice(index, 0, moved)
		dragRef.current = index
		setSurvey({ ...survey, steps })
	}

	async function handleDrop() {
		if (!survey) return
		dragRef.current = null
		try {
			await adminApi.reorderSteps(
				id,
				survey.steps.map((s) => s.id),
			)
		} catch (e: unknown) {
			setError(e instanceof Error ? e.message : "Failed to reorder")
			load()
		}
	}

	if (loading) return <p className="text-sm text-(--color-text-muted)">Loading…</p>
	if (!survey) return <p className="text-sm text-(--color-danger)">Survey not found.</p>

	return (
		<div>
			<div className="mb-1 flex items-center gap-2 text-sm text-(--color-text-muted)">
				<Link href="/admin" className="hover:text-(--color-text)">
					Surveys
				</Link>
				<span>/</span>
				<span className="text-(--color-text)">{survey.title}</span>
			</div>

			<div className="mb-6 flex items-start justify-between gap-4">
				<div className="flex-1">
					{editingTitle ? (
						<div className="flex items-center gap-2">
							<input
								type="text"
								value={titleDraft}
								onChange={(e) => setTitleDraft(e.target.value)}
								onKeyDown={(e) => e.key === "Enter" && saveTitle()}
								onBlur={saveTitle}
								className="rounded-md border border-(--color-primary) bg-(--color-background) px-3 py-1.5 text-2xl font-bold text-(--color-text) focus:outline-none"
							/>
						</div>
					) : (
						<button
							type="button"
							onClick={() => setEditingTitle(true)}
							className="text-2xl font-bold text-(--color-text) hover:text-(--color-primary)"
						>
							{survey.title}
						</button>
					)}
					<p className="mt-1 text-sm text-(--color-text-muted)">{survey.description || "No description"}</p>
				</div>
				<div className="flex shrink-0 items-center gap-2">
					<Link
						href={`/admin/surveys/${id}/theme`}
						className="rounded-md border border-(--color-border) px-3 py-1.5 text-sm text-(--color-text) hover:bg-(--color-background-muted)"
					>
						Theme
					</Link>
					<Link
						href={`/admin/surveys/${id}/preview`}
						className="rounded-md border border-(--color-border) px-3 py-1.5 text-sm text-(--color-text) hover:bg-(--color-background-muted)"
					>
						Preview
					</Link>
					<button
						type="button"
						onClick={handlePublish}
						className={`rounded-md px-3 py-1.5 text-sm font-medium ${
							survey.status === "published"
								? "border border-(--color-border) text-(--color-text) hover:bg-(--color-background-muted)"
								: "bg-(--color-primary) text-(--color-primary-foreground) hover:bg-(--color-primary-hover)"
						}`}
					>
						{survey.status === "published" ? "Unpublish" : "Publish"}
					</button>
					<span
						className={`rounded-full px-2 py-0.5 text-xs font-medium ${
							survey.status === "published"
								? "bg-(--color-primary) text-(--color-primary-foreground)"
								: "bg-(--color-background-muted) text-(--color-text-muted)"
						}`}
					>
						{survey.status}
					</span>
				</div>
			</div>

			{error && (
				<div className="mb-4 rounded-md border border-(--color-danger) bg-(--color-background-muted) p-3 text-sm text-(--color-danger)">
					{error}
				</div>
			)}

			<div className="mb-4 flex items-center justify-between">
				<h2 className="text-lg font-semibold text-(--color-text)">Steps</h2>
				<button
					type="button"
					onClick={() => setAddingStep(true)}
					className="rounded-md border border-(--color-border) px-3 py-1.5 text-sm text-(--color-text) hover:bg-(--color-background-muted)"
				>
					Add Step
				</button>
			</div>

			{addingStep && (
				<form
					onSubmit={handleAddStep}
					className="mb-4 grid grid-cols-2 gap-3 rounded-lg border border-(--color-border) bg-(--color-surface) p-4"
				>
					<input
						type="text"
						placeholder='Slug (e.g. "about")'
						value={newSlug}
						onChange={(e) => setNewSlug(e.target.value)}
						className="rounded-md border border-(--color-border) bg-(--color-background) px-3 py-2 text-sm text-(--color-text) focus:ring-2 focus:ring-(--color-primary) focus:outline-none"
					/>
					<input
						type="text"
						placeholder="Step title"
						value={newStepTitle}
						onChange={(e) => setNewStepTitle(e.target.value)}
						className="rounded-md border border-(--color-border) bg-(--color-background) px-3 py-2 text-sm text-(--color-text) focus:ring-2 focus:ring-(--color-primary) focus:outline-none"
					/>
					<div className="col-span-2 flex gap-2">
						<button
							type="submit"
							className="rounded-md bg-(--color-primary) px-4 py-2 text-sm font-medium text-(--color-primary-foreground) hover:bg-(--color-primary-hover)"
						>
							Add
						</button>
						<button
							type="button"
							onClick={() => setAddingStep(false)}
							className="rounded-md border border-(--color-border) px-4 py-2 text-sm text-(--color-text) hover:bg-(--color-background-muted)"
						>
							Cancel
						</button>
					</div>
				</form>
			)}

			{survey.steps.length === 0 ? (
				<p className="text-sm text-(--color-text-muted)">No steps yet. Add one above.</p>
			) : (
				<ul className="space-y-2">
					{survey.steps.map((step: Step, index: number) => (
						<li
							key={step.id}
							draggable
							onDragStart={() => handleDragStart(index)}
							onDragOver={(e) => handleDragOver(e, index)}
							onDrop={handleDrop}
							className="flex cursor-grab items-center gap-3 rounded-lg border border-(--color-border) bg-(--color-surface) p-3 active:cursor-grabbing"
						>
							<span className="text-(--color-text-muted) select-none">⠿</span>
							<span className="w-5 shrink-0 text-center text-sm text-(--color-text-muted)">{index + 1}</span>
							<div className="min-w-0 flex-1">
								<span className="text-sm font-medium text-(--color-text)">{step.title}</span>
								<span className="ml-2 text-xs text-(--color-text-muted)">/{step.slug}</span>
								{step.skip_if && (
									<span className="ml-2 rounded-full bg-(--color-background-muted) px-2 py-0.5 text-xs text-(--color-text-muted)">
										conditional
									</span>
								)}
							</div>
							<span className="shrink-0 text-xs text-(--color-text-muted)">
								{(step.nodes as unknown[]).length} node(s)
							</span>
							<div className="flex shrink-0 items-center gap-1">
								<Link
									href={`/admin/surveys/${id}/steps/${step.id}`}
									className="rounded-md border border-(--color-border) px-3 py-1 text-sm text-(--color-text) hover:bg-(--color-background-muted)"
								>
									Edit
								</Link>
								<button
									type="button"
									onClick={() => handleDeleteStep(step.id, step.title)}
									className="rounded-md border border-(--color-danger) px-3 py-1 text-sm text-(--color-danger) hover:bg-(--color-background-muted)"
								>
									Delete
								</button>
							</div>
						</li>
					))}
				</ul>
			)}
		</div>
	)
}
