import Image from "next/image";

const tags = [
  "CIS Male",
  "Friend",
  "South Asia",
  "Bisexual",
  "Pansexual",
  "Tall",
  "Gay",
  "Rest of world",
];

export default function About() {
  return (
    <section className="mx-auto grid w-[90%] max-w-6xl items-center gap-10 py-16 md:grid-cols-2 md:gap-16">
      {/* Text side */}
      <div>
        <h2 className="text-3xl font-bold md:text-4xl">balma</h2>
        <h3 className="mt-3 max-w-xs text-lg font-semibold leading-snug md:text-xl">
          Unlimited combinations of dummy text
        </h3>
        <p className="mt-4 max-w-xs text-xs leading-relaxed text-dark/80">
          Lorem Ipsum is simply dummy text of the printing and typesetting.
          Lorem Ipsum is simply
        </p>

        <ul className="mt-8 flex max-w-sm flex-wrap gap-3">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-brand px-6 py-2.5 text-xs font-semibold text-dark"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {/* Image side */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
        <Image
          src="/taj-mahal.jpg"
          alt="Two men holding hands in front of the Taj Mahal"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}