export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="inline-flex w-16 h-16 border border-gold-500 rotate-45 items-center justify-center mb-6">
          <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin -rotate-45" />
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-gold-500">Loading</p>
      </div>
    </div>
  );
}
