export function LanguageSwitch() {
  return (
    <div
      role="group"
      aria-label="Language"
      className="hidden h-[34px] w-[120px] items-center rounded-full bg-white/[0.04] p-1 text-[13px] font-medium leading-none text-[#b5bbbf] sm:flex"
    >
      <span
        aria-current="true"
        className="flex h-[26px] w-[38px] shrink-0 items-center justify-center rounded-full bg-white/[0.12] text-white"
      >
        EN
      </span>
      <span className="flex h-[26px] flex-1 items-center justify-center">繁</span>
      <span className="flex h-[26px] flex-1 items-center justify-center">简</span>
    </div>
  );
}
