import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center gap-10 py-24 px-6 sm:px-16 bg-white dark:bg-black">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={120}
          height={24}
          priority
        />

        <div className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Animation Gallery
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Click any animation below to open its dedicated page and see it in action.
          </p>
        </div>

        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Link
            href="/customize"
            className="group rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-500"
          >
            <h2 className="mb-1 text-lg font-semibold text-black dark:text-zinc-50">
              Customize Animation
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Go to the `/customize` page to view the customize animation.
            </p>
          </Link>

          <Link
            href="/smoke"
            className="group rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-500"
          >
            <h2 className="mb-1 text-lg font-semibold text-black dark:text-zinc-50">
              Smoke Animation
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Navigate to `/smoke` to see the smoke animation.
            </p>
          </Link>

          <Link
            href="/revolt"
            className="group rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-500"
          >
            <h2 className="mb-1 text-lg font-semibold text-black dark:text-zinc-50">
              Revolt Animation
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Visit `/revolt` to preview the revolt animation.
            </p>
          </Link>

          <Link
            href="/empower"
            className="group rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-500"
          >
            <h2 className="mb-1 text-lg font-semibold text-black dark:text-zinc-50">
              Empower Animation
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Open `/empower` to see the empower animation.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
