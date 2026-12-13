import type { ServiceTone } from "@/lib/content/services";

export const serviceGlows: Record<ServiceTone, string> = {
  blue: "radial-gradient(58% 68% at 54% 42%, rgba(31,166,255,0.55) 0%, rgba(31,166,255,0.16) 48%, transparent 74%), radial-gradient(40% 55% at 72% 66%, rgba(38,157,135,0.26), transparent 72%)",
  magenta:
    "radial-gradient(58% 68% at 66% 44%, rgba(201,20,92,0.55) 0%, rgba(90,10,42,0.24) 55%, transparent 76%), radial-gradient(28% 40% at 80% 52%, rgba(255,198,217,0.2), transparent 70%)",
  green:
    "radial-gradient(58% 68% at 60% 42%, rgba(16,138,98,0.5) 0%, rgba(4,40,32,0.28) 55%, transparent 76%), radial-gradient(24% 30% at 56% 30%, rgba(157,255,218,0.2), transparent 70%)",
  violet:
    "radial-gradient(60% 70% at 54% 46%, rgba(122,60,255,0.5) 0%, rgba(36,16,92,0.26) 58%, transparent 78%), radial-gradient(25% 35% at 70% 52%, rgba(201,144,255,0.18), transparent 70%)",
  orange:
    "radial-gradient(62% 70% at 34% 64%, rgba(255,98,0,0.5) 0%, rgba(74,14,5,0.3) 58%, transparent 78%)",
  gold: "radial-gradient(58% 62% at 52% 68%, rgba(201,138,24,0.5) 0%, rgba(74,42,2,0.3) 58%, transparent 78%), radial-gradient(24% 28% at 62% 68%, rgba(255,199,89,0.18), transparent 70%)",
};
