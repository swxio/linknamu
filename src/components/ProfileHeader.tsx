import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={imageSrc}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        priority
        className="h-28 w-28 rounded-full border-2 border-zinc-900 object-cover sm:h-32 sm:w-32 dark:border-zinc-100"
      />
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      {/* 소개글 첫 줄은 기본 크기, 둘째 줄부터는 한 단계 작게 */}
      {bio.split("\n").map((line, i) => (
        <p
          key={i}
          className={`${i === 0 ? "mt-2 text-sm" : "mt-1 text-xs"} text-zinc-500 dark:text-zinc-400`}
        >
          {line}
        </p>
      ))}
    </header>
  );
}
