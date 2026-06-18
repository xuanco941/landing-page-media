export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-[3px] border-line border-t-magenta rounded-full animate-spin" />
        <span className="text-[13px] text-muted font-medium">Đang tải…</span>
      </div>
    </div>
  );
}
