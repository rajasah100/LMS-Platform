// Simple animated grey placeholder blocks used while data is loading,
// replacing plain "Loading…" text across list/detail pages.

export const SkeletonCard = () => (
  <div className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
    <div className="h-44 w-full bg-gray-200" />
    <div className="space-y-3 p-5">
      <div className="h-4 w-3/4 rounded bg-gray-200" />
      <div className="h-3 w-full rounded bg-gray-100" />
      <div className="h-3 w-5/6 rounded bg-gray-100" />
      <div className="h-8 w-full rounded-lg bg-gray-100" />
    </div>
  </div>
);

export const SkeletonCardGrid = ({ count = 6 }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
  </div>
);

export const SkeletonRow = () => (
  <div className="flex animate-pulse items-center gap-3 rounded-lg border border-gray-100 p-3">
    <div className="h-10 w-10 shrink-0 rounded-full bg-gray-200" />
    <div className="flex-1 space-y-2">
      <div className="h-3 w-1/3 rounded bg-gray-200" />
      <div className="h-2.5 w-1/2 rounded bg-gray-100" />
    </div>
  </div>
);

// Stacked text blocks, for list pages like FAQs, jobs and reviews.
export const SkeletonList = ({ count = 4 }) => (
  <div className="space-y-3">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="animate-pulse space-y-3 rounded-2xl border border-gray-100 bg-white p-5">
        <div className="h-4 w-2/3 rounded bg-gray-200" />
        <div className="h-3 w-full rounded bg-gray-100" />
        <div className="h-3 w-4/6 rounded bg-gray-100" />
      </div>
    ))}
  </div>
);

// Same footprint as HeroCarousel so the page doesn't jump when banners load.
export const SkeletonHero = () => (
  <section className="mt-[var(--header-h)] w-full py-12 sm:py-16 lg:py-20">
    <div className="container-x grid w-full animate-pulse items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="space-y-4">
        <div className="h-10 w-5/6 rounded bg-gray-200" />
        <div className="h-10 w-2/3 rounded bg-gray-200" />
        <div className="h-4 w-full rounded bg-gray-100" />
        <div className="h-4 w-4/5 rounded bg-gray-100" />
        <div className="mt-8 h-12 w-full rounded-lg bg-gray-100" />
      </div>
      <div className="h-64 w-full rounded-3xl bg-gray-200 sm:h-80 md:h-96 lg:h-[420px]" />
    </div>
  </section>
);

export const SkeletonDetail = () => (
  <div className="animate-pulse">
    <div className="h-10 w-2/3 rounded bg-gray-200" />
    <div className="mt-4 h-4 w-full rounded bg-gray-100" />
    <div className="mt-2 h-4 w-5/6 rounded bg-gray-100" />
    <div className="mt-8 h-64 w-full rounded-2xl bg-gray-200" />
  </div>
);

// Shown when a page's data request fails for a reason other than "not found"
// (e.g. the API is down), so it doesn't sit on a skeleton forever.
export const LoadError = () => (
  <div className="container-x pt-[var(--header-h)] pb-24 text-center">
    <p className="mt-16 font-bold text-ink">We couldn't load this page.</p>
    <p className="mt-2 text-sm text-ink/50">Please check your connection and refresh.</p>
  </div>
);
