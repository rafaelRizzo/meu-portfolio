import { Badge } from "@/components/ui/badge"
import { stack } from "@/data/stack"
import { cn } from "@/lib/utils"

/** Faixa contínua com a stack. Com movimento reduzido vira uma lista rolável parada. */
export function StackMarquee() {
  // A lista aparece duas vezes para o loop emendar em -50%. A cópia some para leitores de tela.
  const items = [...stack, ...stack]

  return (
    <div
      aria-label="Stack"
      role="list"
      className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]"
    >
      <div className="animate-marquee flex w-max gap-2 hover:[animation-play-state:paused] motion-reduce:animate-none">
        {items.map((tech, i) => (
          <div key={`${tech.label}-${i}`} role="listitem" aria-hidden={i >= stack.length || undefined}>
            <Badge
              className={cn(
                "border dark:border-(--badge-solid) dark:bg-(--badge-solid) dark:[--badge-solid:color-mix(in_oklab,var(--tint)_10%,var(--background))]",
                tech.className,
              )}
            >
              {tech.icon}
              <span>{tech.label}</span>
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
