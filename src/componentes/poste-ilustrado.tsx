import { cn } from '@/lib/utiles';

/** El poste de la puerta: vidrio con rayas en movimiento entre dos casquetes de metal. */
export const PosteIlustrado = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn('flex w-28 flex-col items-center', className)}>
    <span className="size-16 rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff,#b9cdee_38%,#5b77a8_78%)] shadow-[0_0_60px_10px_rgb(0_127_255/0.35)]" />
    <span className="-mt-2 h-5 w-20 rounded-t-xl bg-linear-to-r from-[#7f93b8] via-white to-[#4c6390]" />
    <span className="h-3 w-28 rounded-sm bg-linear-to-r from-[#7f93b8] via-white to-[#4c6390]" />
    <span className="relative min-h-0 w-22 flex-1 overflow-hidden">
      <span className="absolute inset-0 animate-poste bg-[repeating-linear-gradient(-45deg,#007fff_0_17px,#fff_17px_34px,#0b3f8f_34px_51px,#fff_51px_68px)] [background-size:96px_96px] [animation-duration:3.2s] [animation-name:poste-grande]" />
      <span className="absolute inset-0 bg-linear-to-r from-black/45 via-white/35 via-30% to-black/55" />
    </span>
    <span className="h-3 w-28 rounded-sm bg-linear-to-r from-[#7f93b8] via-white to-[#4c6390]" />
    <span className="h-7 w-20 rounded-b-3xl bg-linear-to-r from-[#7f93b8] via-white to-[#4c6390]" />
  </div>
);
