export default function Loader() {
  return (
    <div className="mt-6 text-center">
      <div className="inline-flex items-center gap-3 glass rounded-full px-5 py-3 shadow">
        <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
        <div className="text-white/80">Fetching current weather…</div>
      </div>
    </div>
  );
}
