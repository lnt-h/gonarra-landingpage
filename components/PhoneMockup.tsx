import Image from "next/image";
import { asset } from "@/lib/site";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** A simple device frame around a 294×640 app screenshot. */
export function PhoneMockup({ src, alt, className = "", priority = false, sizes = "(min-width: 1024px) 280px, 60vw" }: Props) {
  return (
    <div
      className={`relative rounded-[2.6rem] bg-[#0d1820] p-[9px] shadow-[0_30px_60px_-20px_rgba(11,48,69,0.45),0_0_0_1px_rgba(11,48,69,0.08)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[2.05rem] bg-white">
        <Image
          src={asset(src)}
          alt={alt}
          width={294}
          height={640}
          priority={priority}
          sizes={sizes}
          quality={90}
          className="block h-auto w-full"
        />
        <div className="pointer-events-none absolute left-1/2 top-2 h-[22px] w-[30%] -translate-x-1/2 rounded-full bg-[#0d1820]" />
      </div>
    </div>
  );
}
