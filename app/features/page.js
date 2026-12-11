import FeatureHero from "@/components/FeatureHero";
import FeatureCards from "@/components/FeatureCards";
import Newsletter from "@/components/Newsletter";

export const metadata = { tittle: "Features | balma" };

export default function FeaturesPage() {
  return (
    <main>
      <FeatureHero />
      <FeatureCards/>
      <Newsletter/>
    </main>
  );
}
