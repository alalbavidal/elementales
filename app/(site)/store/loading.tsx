function CardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] bg-muted/20" />
      <div className="pt-4 pb-2 space-y-2">
        <div className="h-6 bg-muted/20 rounded-sm w-3/4" />
        <div className="h-4 bg-muted/15 rounded-sm w-full" />
        <div className="h-4 bg-muted/15 rounded-sm w-2/3" />
        <div className="h-4 bg-muted/20 rounded-sm w-1/4 mt-3" />
      </div>
    </div>
  );
}

export default function StoreLoading() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      <header className="mb-16 max-w-xl animate-pulse">
        <div className="h-3 bg-muted/20 rounded-sm w-32 mb-4" />
        <div className="h-14 bg-muted/20 rounded-sm w-48 mb-6" />
        <div className="h-4 bg-muted/15 rounded-sm w-full mb-2" />
        <div className="h-4 bg-muted/15 rounded-sm w-2/3" />
        <div className="mt-8 w-12 h-px bg-muted/30" />
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </main>
  );
}
