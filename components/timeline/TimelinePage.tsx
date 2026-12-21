import PageShell from "@/components/PageShell";
import SimpleCard, { CardGrid, SimpleHero } from "@/components/simple/SimpleCard";

import { timeline } from "../../src/data/timeline/timeline";

export default function TimelinePage() {
  const newestFirst = [...timeline].reverse();

  return (
    <PageShell>
      <SimpleHero title="Timeline" kind="news" />
      <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-zinc-100">
        Newest first, from the December 8 update back to the first trailer in 2023. Cards with a write-up open that news page.
      </p>
      <CardGrid count={newestFirst.length}>
        {newestFirst.map((event) => (
          <SimpleCard
            key={`${event.date}-${event.title}`}
            href={event.href}
            title={event.title}
            image={event.image?.src}
            imageAlt={event.image?.alt}
            eyebrow={event.date}
            line={event.description}
            kind="news"
          />
        ))}
      </CardGrid>
    </PageShell>
  );
}
