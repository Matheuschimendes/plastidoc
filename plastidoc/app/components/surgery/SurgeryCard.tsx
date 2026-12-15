import Image from "next/image";

interface SurgeryCardProps {
  label: string;
  icon: string;
  active?: boolean;
  onClick: () => void;
}

export function SurgeryCard({
  label,
  icon,
  active,
  onClick,
}: SurgeryCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={Boolean(active)}
      className={`flex min-h-36 min-w-0 flex-col items-center justify-center rounded-2xl border p-3 text-center sm:p-4 transition hover:-translate-y-1 hover:border-[var(--brand)] hover:bg-[var(--brand-light)] hover:shadow-md ${
        active
          ? "border-[var(--brand)] bg-[var(--brand-light)]"
          : "border-[var(--border)] bg-white"
      }`}
    >
      <Image
        src={icon}
        alt={label}
        width={54}
        height={54}
        className="mb-4"
      />

      <span className="text-sm font-bold text-[var(--primary-dark)]">
        {label}
      </span>
    </button>
  );
}