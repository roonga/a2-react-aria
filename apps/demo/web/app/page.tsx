import Chat from "@/components/Chat"

export default function Home() {
	return (
		<main className="flex min-h-screen items-start justify-center p-6 pt-16">
			<div className="w-full max-w-3xl">
				<h1 className="mb-2 text-center text-2xl font-bold text-(--color-text)">Restaurant Booking</h1>
				<p className="mb-6 text-center text-sm text-(--color-text-muted)">
					Powered by <span className="font-medium text-(--color-primary)">@a2ra/core</span> + Google ADK
				</p>
				<Chat />
			</div>
		</main>
	)
}
