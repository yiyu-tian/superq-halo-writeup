import { createFileRoute } from "@tanstack/react-router";
import { Nav, Hero } from "@/components/sq/NavHero";
import { FirstResult } from "@/components/sq/FirstResult";
import { Selection } from "@/components/sq/Selection";
import { ModelSelect } from "@/components/sq/ModelSelect";
import { Training } from "@/components/sq/Training";
import { Findings } from "@/components/sq/Findings";
import { Reproduce, Footer } from "@/components/sq/Reproduce";
import { Circuit, StarField } from "@/components/sq/pixel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SuperQ · Teaching gpt-oss-20b to write secure code" },
      { name: "description", content: "SuperQ fine-tuned gpt-oss-20b with GRPO to write secure Python services. Joint functional and security passes rose from 43.1% to 69.4% on held-out BaxBench." },
      { property: "og:title", content: "SuperQ · Teaching gpt-oss-20b to write secure code" },
      { property: "og:description", content: "SuperQ: gpt-oss-20b rose from 43.1% to 69.4% joint passes on held-out BaxBench. Interactive report for the 2026 White Circle Halo Competition." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative">
      <StarField />
      <Nav />
      <Circuit side="left" />
      <Circuit side="right" />
      <main>
        <Hero />
        <FirstResult />
        <Selection />
        <ModelSelect />
        <Training />
        <Findings />
        <Reproduce />
      </main>
      <Footer />
    </div>
  );
}
