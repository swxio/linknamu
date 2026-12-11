import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-white p-1 shadow-[0_18px_40px_-12px_rgb(160_90_55/0.45),0_4px_10px_-4px_rgb(160_90_55/0.2)] ring-1 ring-black/5">
        <Image
          src={imageSrc}
          alt={`${name} 프로필 사진`}
          width={128}
          height={128}
          priority
          className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      {/* 소개글 첫 줄은 기본 크기, 둘째 줄부터는 한 단계 작게 */}
      {bio.split("\n").map((line, i) => (
        <p
          key={i}
          className={`${i === 0 ? "mt-2 text-[15px]" : "mt-1 text-[13px]"} leading-relaxed text-muted`}
        >
          {line}
        </p>
      ))}
    </header>
  );
}
