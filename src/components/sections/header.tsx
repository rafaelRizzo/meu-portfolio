import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler"
import { BlurFade } from "@/components/magicui/blur-fade"
import { profile } from "@/data/profile"

export function Header() {
  return (
    <header>
      <BlurFade className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">./{profile.name}</h1>
          <p className="text-muted-foreground mt-1 text-sm">{profile.role}</p>
        </div>
        <AnimatedThemeToggler />
      </BlurFade>
    </header>
  )
}
