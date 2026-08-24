type LinkCardProps = {
  href: string;
  label: string;
  clicks: number;
  onClick?: () => void;
};

export default function LinkCard({ href, label, clicks, onClick }: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex w-full items-center justify-center rounded-2xl border border-white/60 bg-white/40 px-6 py-4 text-base font-medium text-[#3a2e28] shadow-[0_4px_20px_-6px_rgba(154,90,40,0.25)] backdrop-blur-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-[0_10px_24px_-8px_rgba(154,90,40,0.3)] active:translate-y-0"
    >
      {label}
      <span className="absolute right-5 text-xs font-normal text-[#8a7566]">
        {clicks}회
      </span>
    </a>
  );
}
