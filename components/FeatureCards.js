import { FiClock, FiStar, FiCalendar } from "react-icons/fi";

const cards = [
  { icon: FiClock, title: "Stories", text: "Lorem Ipsum is simply dummy text of the printing and typesetting." },
  { icon: FiStar, title: "Premium Plan", text: "Lorem Ipsum is simply dummy text of the printing and typesetting." },
  { icon: FiCalendar, title: "Events", text: "Lorem Ipsum is simply dummy text of the printing and typesetting." },
];

export default function FeatureCards() {
  return (
    <section className="mx-auto w-[90%] max-w-5xl py-10">
      <ul className="grid gap-6 md:grid-cols-3">
        {cards.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="flex flex-col items-center gap-3 rounded-xl bg-white p-8 text-center shadow-lg"
          >
            <Icon size={22} className="text-brand" />
            <h3 className="text-sm font-semibold">{title}</h3>
            <p className="text-[11px] leading-relaxed text-dark/70">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}