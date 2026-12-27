interface AdSlotProps {
  variant?: 'horizontal' | 'rectangle' | 'inline';
  className?: string;
}

export function AdSlot({ variant = 'horizontal', className = '' }: AdSlotProps) {
  const heightClass =
    variant === 'rectangle'
      ? 'min-h-[250px]'
      : variant === 'inline'
        ? 'min-h-[90px]'
        : 'min-h-[90px] sm:min-h-[104px]';

  return (
    <aside
      aria-label="Advertisement placeholder"
      className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-[#F1F5F9]/60 px-4 py-5 text-center ${heightClass} ${className}`}
    >
      <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#64748B]">
        Advertisement
      </span>
      <span className="mt-1 text-xs text-[#64748B]">
        Reserved ad placement · No third-party ad script loaded
      </span>
    </aside>
  );
}
