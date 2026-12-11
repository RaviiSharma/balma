
import Image from "next/image";
import Link from "next/link";

export default function AdCard({ad,featured = false }){
 return (
    <article
    className={featured ? "grid items-center gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10" : "flex flex-col gap-5"}>
        <div
        className={`relative w-full overflow-hidden rounded-md ${featured ? "aspect-[4/3]":"aspect-[16/10]"}`}
        >
            <Image
            src={ad.image}
            alt={ad.alt}
            fill
            sizes="(min-width:768px) 50vw 100vw"
            className="object-cover"
            />
        </div>
        <div className="space-y-3">
            <p className="text-[10px] text-dark/50">{ad.label}</p>
            <h2 className={`font-semibold leading-sung ${featured ? "text-xl md:text-2xl" : "text-base md:text-lg"}`}           
            >
                
                {ad.title}
                
                </h2>

                <p className="text-xs leading-relaxed text-dark/70">{ad.text}</p>
                <Link
                href={ad.href}
                className="inline-block rounded px-5 py-2 text-[11px] font-semibold text-dark hover:opacity-90"
                >{ad.cta}
                </Link>

        </div>
    </article>
 )
}