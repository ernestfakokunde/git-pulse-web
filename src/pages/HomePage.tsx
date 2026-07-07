import { Link } from 'react-router-dom'
import HomeUi from '../assets/Homeui.png'

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="ml-2"
    >
      <path
        d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-[1280px] px-6 pb-12 pt-4 md:px-10 md:pb-16 md:pt-8 lg:flex lg:flex-1 lg:min-h-0 lg:items-center lg:pb-6 lg:pt-0">
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:h-full lg:grid-cols-[1fr_auto] lg:gap-6 xl:gap-8">
        <div className="flex flex-col justify-center">
          <h1 className="text-[3rem] font-extrabold leading-[1.12] tracking-wide text-[#111827] sm:text-[2.5rem] lg:text-[3.8rem]">
            GitPulse -
            <br />
            The Github Commit Tracker
            <br />
            for <span className="text-[#024d2e]">All</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#6B7280] md:text-[17px] md:leading-7 lg:mt-6">
            <span className="font-bold">Can You Keep Up with the Heat🔥</span>
            <br />
            Code smarter, Commit daily consistently and rank up in leaderboards. Challenge with others and stand out
          </p>

          <Link
            to="/waitlist"
            className="mt-7 inline-flex w-fit items-center rounded-full bg-[#145b3d] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0f631c] lg:mt-8"
          >
            Get Started
            <ArrowIcon />
          </Link>
        </div>

        <div className="flex items-center justify-center lg:h-full lg:min-h-0">
          <div
            className="flex aspect-[9/19] w-full max-w-[280px] items-center justify-center rounded-[2.5rem] border-2 border-dashed border-[#D1D5DB] bg-[#F9FAFB] sm:max-w-[300px] lg:h-full lg:max-h-full lg:w-auto lg:max-w-none"
            aria-label="GitPulse app preview"
          >
            <span className="rounded-2xl px-4 text-center text-sm font-medium text-[#9CA3AF]">
              <img src={HomeUi} alt="Git pulse ui" className="rounded-3xl" />
            </span>
          </div>
        </div>
      </div>
    </main>
  )
}
