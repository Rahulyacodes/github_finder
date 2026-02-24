function Skeleton() {
  return (
    <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full animate-pulse">
      {/* mimics the top section of ProfileCard */}
      <div className="flex items-start gap-5">
        {/* avatar placeholder */}
        <div className="w-20 h-20 rounded-full bg-zinc-800 shrink-0" />

        {/* name + handle + bio placeholder */}
        <div className="flex flex-col gap-2 flex-1 mt-1">
          <div className="h-4 bg-zinc-800 rounded w-1/3" />
          <div className="h-3 bg-zinc-800 rounded w-1/4" />
          <div className="h-3 bg-zinc-800 rounded w-full mt-1" />
          <div className="h-3 bg-zinc-800 rounded w-2/3" />
        </div>
      </div>

      {/* mimics stats row */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        <div className="bg-zinc-800 rounded-xl h-16" />
        <div className="bg-zinc-800 rounded-xl h-16" />
        <div className="bg-zinc-800 rounded-xl h-16" />
      </div>

      {/* mimics repo cards */}
      <div className="flex flex-col gap-3 mt-4">
        <div className="h-3 bg-zinc-800 rounded w-1/4 mt-2" />
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-zinc-800 rounded-xl h-20" />
        ))}
      </div>
    </div>
  );
}

export default Skeleton;
