export default function Loading() {
  return (
    <section className="container-shell py-12">
      <div className="grid gap-6">
        <div className="h-8 w-56 animate-pulse rounded-full bg-muted" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="surface-card overflow-hidden">
              <div className="aspect-[4/5] animate-pulse bg-muted" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-24 animate-pulse rounded-full bg-muted" />
                <div className="h-6 w-3/4 animate-pulse rounded-full bg-muted" />
                <div className="h-4 w-full animate-pulse rounded-full bg-muted" />
                <div className="h-11 w-full animate-pulse rounded-full bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
