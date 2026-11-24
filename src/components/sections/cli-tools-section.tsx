import { BlurFade } from "@/components/magicui/blur-fade";
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/ui/terminal";
import { BLUR_FADE_DELAY } from "./constants";
import styles from "./cli-tools-section.module.css";

export function CLIToolsSection() {
  return (
    <section id="cli-tools" aria-labelledby="cli-tool-heading">
      <div className="space-y-8 w-full">
        <BlurFade delay={BLUR_FADE_DELAY * 14}>
          <div className="flex flex-col items-center justify-center space-y-4 text-center py-4">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                Qeth · v0.1.0
              </div>
              <h2 id="cli-tool-heading" className="text-3xl font-bold tracking-tighter sm:text-5xl">
                My CLI Tool
              </h2>
              <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                One CLI for local RAG checks, agent traces, bounded crawling,
                and offline survey routes.
              </p>
            </div>
          </div>
          <div className="space-y-4 w-full px-4">
            <Terminal sequence className={`w-full max-w-full ${styles.terminal}`}>
              <AnimatedSpan className="text-muted-foreground">
                # Install with npm. Requires Node.js 22.18 or newer.
              </AnimatedSpan>
              <TypingAnimation className="text-green-500" duration={30}>
                npm install -g @ungaaaabungaaa/qeth
              </TypingAnimation>
              <AnimatedSpan className="mt-2 text-muted-foreground">
                # Or install with Homebrew.
              </AnimatedSpan>
              <TypingAnimation className="text-green-500" duration={30}>
                brew install ungaaaabungaaa/tap/qeth
              </TypingAnimation>
              <AnimatedSpan className="mt-2 text-muted-foreground">
                # See available commands and options.
              </AnimatedSpan>
              <TypingAnimation className="text-blue-500" duration={30}>
                qeth --help
              </TypingAnimation>
              <AnimatedSpan className="mt-2 text-muted-foreground">
                # 1. Check local documents or chunk JSON for duplicates and missing fields.
              </AnimatedSpan>
              <TypingAnimation className="text-blue-500" duration={25}>
                qeth rag scan ./docs --json
              </TypingAnimation>
              <AnimatedSpan className="mt-2 text-muted-foreground">
                # 2. Summarize timings, errors, tokens, and supplied costs in a saved trace.
              </AnimatedSpan>
              <TypingAnimation className="text-blue-500" duration={25}>
                qeth trace ./run.json --json
              </TypingAnimation>
              <AnimatedSpan className="mt-2 text-muted-foreground">
                # 3. Crawl one site with page/depth limits and robots.txt checks.
              </AnimatedSpan>
              <TypingAnimation className="text-blue-500" duration={20}>
                qeth crawl https://example.com --max-pages 5 --max-depth 1 --json
              </TypingAnimation>
              <AnimatedSpan className="mt-2 text-muted-foreground">
                # 4. Plan an offline survey route from a GeoJSON polygon.
              </AnimatedSpan>
              <TypingAnimation className="text-blue-500" duration={25}>
                qeth mission plan ./area.geojson --spacing 20 --speed 5 --json
              </TypingAnimation>
              <AnimatedSpan className="mt-2 text-muted-foreground">
                # Reports print to the terminal. Add --out to save a new JSON file.
              </AnimatedSpan>
              <TypingAnimation className="text-blue-500" duration={20}>
                qeth trace ./run.json --json --out ./trace-report.json
              </TypingAnimation>
            </Terminal>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
