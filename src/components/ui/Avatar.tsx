import Image from "next/image";

interface AvatarProps {
  src?: string;
  name: string;
  size?: number;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Avatar({ src, name, size = 128 }: AvatarProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={size}
        height={size}
        className="rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className="flex items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-600 font-semibold text-white"
      style={{ width: size, height: size, fontSize: size / 3 }}
    >
      {getInitials(name)}
    </div>
  );
}
