import { BlurFade } from "@/components/magicui/blur-fade"
import { profile } from "@/data/profile"
import { StackMarquee } from "./stack-marquee"

export function About() {
  const year = new Date().getFullYear()
  const stats = [
    { value: `${year - profile.startedWorkingYear}+`, label: "anos de experiência" },
    { value: `${profile.projectsCount}+`, label: "projetos publicados" },
  ]
  const [intro, mission] = profile.summary
  const { current } = profile

  return (
    <div className="space-y-8">
      <BlurFade>
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          {stats.map((stat) => (
            <p key={stat.label} className="flex items-baseline gap-2">
              <span className="text-5xl font-semibold tracking-tighter sm:text-6xl">{stat.value}</span>
              <span className="text-muted-foreground text-xs">{stat.label}</span>
            </p>
          ))}
        </div>
      </BlurFade>

      <BlurFade delay={0.08} className="space-y-4 text-sm leading-relaxed">
        <p className="text-muted-foreground flex items-center gap-2 text-xs">
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500/60" />
            <span className="relative inline-flex size-2 rounded-full bg-green-500" />
          </span>
          {current.title} desde {current.since}
        </p>
        <p>{intro}</p>
        <p className="border-l-2 pl-4 font-medium">{mission}</p>
      </BlurFade>

      <BlurFade delay={0.16}>
        <StackMarquee />
      </BlurFade>
    </div>
  )
}
