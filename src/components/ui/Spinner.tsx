export function Spinner({ label }: { label: string }) {
  return (
    <div role="status" className="flex flex-col items-center py-12 text-muted">
      <div className="size-10 animate-spin rounded-full border-4 border-brand-soft border-t-brand" />
      <p className="mt-4">{label}</p>
    </div>
  );
}
