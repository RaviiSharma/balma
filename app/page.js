import Image from "next/image";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/gallery";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Gallery />
      </main>
    </>
  );
}
