export function LanguageSwitch() {
  return (
    <div
      role="group"
      aria-label="Language"
      className="hidden h-[34px] w-[120px] items-center rounded-full bg-white/[0.04] p-1 text-[11px] font-medium text-mist/70 sm:flex"
    >
      <span
        aria-current="true"
        className="flex h-[26px] flex-1 items-center justify-center rounded-full bg-white/[0.12] text-white"
      >
        EN
      </span>
      <span className="flex h-[26px] flex-1 items-center justify-center">繁</span>
      <span className="flex h-[26px] flex-1 items-center justify-center">简</span>
    </div>
  );
}
