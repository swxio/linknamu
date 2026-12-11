import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import { SiGithub, SiInstagram, SiNaver } from "react-icons/si";

// 보여 주기용 더미 데이터 — 나중에 실제 내용으로 교체
const profile = {
  name: "한 길",
  bio: "50억 자산가가 목표인 20대\nai에 관심 많아요",
  imageSrc: "/profile.png",
};

const links = [
  {
    title: "깃허브",
    url: "https://github.com/swxio",
    icon: <SiGithub aria-hidden className="h-5 w-5" />,
  },
  {
    title: "블로그",
    url: "https://blog.naver.com/o1ne_way",
    icon: <SiNaver aria-hidden className="h-5 w-5 text-[#03C75A]" />,
  },
  {
    title: "인스타",
    url: "https://www.instagram.com/sw_xio",
    icon: <SiInstagram aria-hidden className="h-5 w-5 text-[#E4405F]" />,
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-7 pt-20 pb-16 sm:px-8 sm:pt-24">
      <ProfileHeader {...profile} />
      <ul className="mt-10 flex flex-col gap-4 sm:gap-5">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
