import LinkCard from "@/components/LinkCard";

const profile = {
  name: "김일윤",
  bio: "세계 최강 바이브코더",
};

const links = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Blog", href: "https://example.com" },
];

export default function Home() {
  return (
    <div className="flex flex-1 items-start justify-center bg-zinc-50 px-4 py-16 dark:bg-black">
      <main className="flex w-full max-w-sm flex-col items-center gap-8">
        <div className="h-36 w-36 rounded-full bg-zinc-300 dark:bg-zinc-700" />

        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            {profile.name}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">{profile.bio}</p>
        </div>

        <div className="flex w-full flex-col gap-5">
          {links.map((link) => (
            <LinkCard key={link.label} href={link.href} label={link.label} />
          ))}
        </div>
      </main>
    </div>
  );
}
