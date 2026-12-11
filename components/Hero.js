import Image from "next/image";

function ProfileCard({ src, alt, className }) {
  return (
    <div
      className={`relative h-60 w-40 overflow-hidden rounded-3xl shadow-xl sm:h-72 sm:w-48 md:h-96 md:w-64 ${className}`}
    >
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}

function ChatBubble({ children, className, tail }) {
  return (
    <div
      className={`absolute z-10 w-32 rounded-2xl bg-white p-3 text-[9px] font-semibold leading-snug text-dark shadow-lg md:w-44 md:text-[11px] ${className}`}
    >
      {children}
      <span
        className={`absolute -bottom-1.5 h-3 w-3 rotate-45 bg-white ${tail}`}
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section>
      {/* Dark banner */}
      <div className="relative h-80 md:h-[26rem]">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />

        <div className="relative mx-auto flex w-[90%] max-w-2xl flex-col items-center gap-4 pt-10 text-center text-white md:pt-14">
          <h1 className="text-2xl font-semibold md:text-3xl">
            Enjoy the colors of South Asia - Worldwide
          </h1>
          <p className="text-xs leading-relaxed text-white/90 md:text-sm">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&apos;s standard dummy
            text ever since the 1500s,
          </p>
        </div>
      </div>

      {/* Cards overlapping banner and white area */}
      <div className="relative mx-auto -mt-28 flex w-[90%] max-w-3xl items-start justify-center gap-4 pb-24 md:-mt-40 md:gap-8 md:pb-32">
        <div className="relative">
          <ProfileCard
            src="/profile-1.jpg"
            alt="Profile 1"
            className="-rotate-6"
          />
          <ChatBubble
            className="bottom-2 -left-6 md:-left-14"
            tail="right-6"
          >
            Hey, How are you? I&apos;ll be filming all day today in the city...
          </ChatBubble>
        </div>

        <div className="relative mt-6 md:mt-4">
          <ProfileCard
            src="/profile-2.jpg"
            alt="Profile 2"
            className="rotate-6"
          />
          <ChatBubble
            className="-right-4 top-4 md:-right-12"
            tail="left-6"
          >
            Wow - cool! Will catch you up in the evening then?
          </ChatBubble>
        </div>
      </div>
    </section>
  );
}