
import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaTwitter,
  FaApple,
  FaGooglePlay,
} from "react-icons/fa";

const columns = ["Guidelines", "Brand", "Media"];

const socials = [
  { icon: FaFacebook, label: "Facebook" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaYoutube, label: "YouTube" },
  { icon: FaLinkedin, label: "LinkedIn" },
  { icon: FaTwitter, label: "Twitter" },
];

export default function Footer() {
//   function handleSubmit(e) {
//     e.preventDefault();
//     // connect to your newsletter service later
//   }

  return (
    <footer className="bg-dark text-white">
      <div className="mx-auto w-[90%] max-w-6xl py-10">
        {/* Top row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="text-xl font-bold">
            balma
          </Link>

          <ul className="flex gap-10 text-[10px] uppercase tracking-wider text-white/50 md:gap-16">
            {columns.map((col) => (
              <li key={col}>
                <Link href="/">{col}</Link>
              </li>
            ))}
          </ul>

          <p className="text-[10px] text-white/70">
            © 2026 All Rights Reserved
          </p>
        </div>

        <hr className="my-8 border-white/10" />

        {/* Bottom row */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Subscribe form */}
          <form className="flex w-full max-w-xs overflow-hidden rounded">
            <input
              type="email"
              required
              placeholder="Enter your email"
              aria-label="Email address"
              className="min-w-0 flex-1 bg-white/10 px-3 py-2.5 text-xs text-white placeholder:text-white/60 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-brand px-4 text-[10px] font-bold text-dark"
            >
              Subscribe
            </button>
          </form>

          {/* Links */}
          <ul className="space-y-2 text-[11px]">
            <li><Link href="/">About Us</Link></li>
            <li><Link href="/">Contact Us</Link></li>
          </ul>

          {/* Social icons */}
          <ul className="grid w-24 grid-cols-3 gap-3 text-brand">
            {socials.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Link href="/" aria-label={label}>
                  <Icon size={16} />
                </Link>
              </li>
            ))}
          </ul>

          {/* Download button */}
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-brand px-6 py-2 text-[11px] font-semibold text-dark"
          >
            Download
            <FaApple size={13} />
            <FaGooglePlay size={11} />
          </Link>
        </div>
      </div>
    </footer>
  );
}