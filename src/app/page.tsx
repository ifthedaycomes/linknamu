import LinkCard from "@/components/LinkCard";

const profile = {
  name: "시공의혁명가",
  bio: "미래를 걷는자 | 요즘에는 AI 개발에 관심이 많아요",
  imageUrl: "/iftheday.png",
};

const links = [
  { label: "📱 GitHub", href: "https://github.com/iftheday" },
  { label: "🇰🇷 블로그", href: "https://m.blog.naver.com/iftheday" },
  { label: "📧 이메일", href: "mailto:iftheday@naver.com" },
];

export default function Home() {
  return (
    <div className="flex flex-1 items-start justify-center bg-gradient-to-b from-[#fffaf3] via-[#fff1e2] to-[#ffe2c7] px-6 py-20 sm:px-8 sm:py-28">
      <main className="flex w-full max-w-sm flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="rounded-full bg-gradient-to-br from-white to-[#ffd6a3] p-1 shadow-[0_12px_28px_-10px_rgba(180,90,30,0.45)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.imageUrl}
              alt={profile.name}
              className="h-32 w-32 rounded-full object-cover ring-2 ring-white"
            />
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <h1 className="text-xl font-bold tracking-tight text-[#3a2e28]">
              {profile.name}
            </h1>
            <p className="text-sm text-[#8a7566]">{profile.bio}</p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4">
          {links.map((link) => (
            <LinkCard key={link.label} href={link.href} label={link.label} />
          ))}
        </div>
      </main>
    </div>
  );
}
