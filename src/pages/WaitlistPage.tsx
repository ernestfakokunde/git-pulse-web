import { useState, type FormEvent } from 'react'

export default function WaitlistPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16 md:px-10">
      <div className="w-full max-w-md text-center">
        <h1 className="text-2xl font-bold tracking-tight text-[#111827] md:text-3xl">
          Enter your email to get notified when GitPulse is live
        </h1>

        {submitted ? (
          <p className="mt-8 text-base font-medium text-[#024d2e]">
            You&apos;re on the list! We&apos;ll notify you as soon as GitPulse launches.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full border border-[#D1D5DB] bg-white px-5 py-3.5 text-[15px] text-[#111827] outline-none transition-colors placeholder:text-[#9CA3AF] focus:border-[#092a1c]"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#092a1c] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0f452e]"
            >
              Notify me
            </button>
          </form>
        )}

        <p className="mt-6 text-sm leading-relaxed text-[#6B7280]">
          Be the first to track your commits, climb the leaderboards, and show the world your coding pulse.
        </p>
      </div>
    </main>
  )
}
