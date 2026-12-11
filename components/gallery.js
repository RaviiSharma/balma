import Image from "next/image";

const photos = [
  {
    src: "/gallery-1.jpg",
    alt: "Friends celebrating Holi with colours",
    box: " h-24 w-full md:h-28 md:mt-8",
  },
  {
    src: "/gallery-2.jpg",
    alt: "People dancing at a celebration",
    box: "h-28 w-full md:h-32 md:mt-4",
  },
  {
    src: "/gallery-3.jpg",
    alt: "Couple in traditional wear",
    box: "h-44 w-full md:h-52",
  },
  {
    src: "/gallery-4.jpg",
    alt: "Couple under falling flower petals",
    box: "h-32 w-full md:h-36 md:mt-2",
  },
];

export default function Gallery() {
  return (
    <section className="mx-auto w-[90%] max-s-6xl pb-24">
      <ul className="grid grid-cols-2 items-start gap-4 md:grid-cols-[1fr_1.4fr_1fr_1.4fr] md:gap-6">
        {photos.map((photo) => (
          <li key={photo.src}>
            <div className={`relative overflow-hidden rounded-md ${photo.box}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
