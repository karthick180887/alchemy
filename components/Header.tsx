import Image from "next/image";
import Link from "next/link";
import { coursesForTechnology, topics, visibleTechnologies } from "@/lib/catalog";
import { MainNav, type NavData } from "./MainNav";

// Builds menu data on the server from the catalog, so menus stay in sync with the course list.
function navData(): NavData {
  const techs = visibleTechnologies();
  return {
    technologies: techs.map((t) => ({
      slug: t.slug,
      name: t.name,
      courses: coursesForTechnology(t.slug)
        .slice(0, 6)
        .map((c) => ({ slug: c.slug, title: c.title })),
    })),
    topics: topics.map((t) => ({ slug: t.slug, name: t.name, blurb: t.blurb })),
  };
}

// Solid background on purpose: a backdrop-filter here would become the containing block
// for the fixed mobile drawer and collapse it to the header's height.
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container-x flex h-18 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="Alchemy Learnsoft home">
          <Image src="/images/logo.png" alt="Alchemy — getting IT done" width={160} height={62} priority />
        </Link>
        <MainNav data={navData()} />
      </div>
    </header>
  );
}
