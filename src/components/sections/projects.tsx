import { useEffect, useRef, useState } from "react"
import { ExternalLink } from "lucide-react"
import { motion } from "motion/react"
import { FaGithub } from "react-icons/fa6"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/ui/terminal"
import { projects, type Project, type Screenshot } from "@/data/projects"
import { cn } from "@/lib/utils"

function BrowserFrame({ project, shot }: { project: Project; shot: Screenshot }) {
  return (
    <a
      href={project.projectLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir ${project.title}`}
      className="group bg-card hover:border-foreground/25 focus-visible:ring-ring/50 block overflow-hidden rounded-lg border transition-colors outline-none focus-visible:ring-[3px]"
    >
      <div className="flex items-center gap-3 border-b px-3 py-2">
        <div className="flex gap-1.5" aria-hidden>
          <span className="bg-muted-foreground/30 size-2 rounded-full" />
          <span className="bg-muted-foreground/30 size-2 rounded-full" />
          <span className="bg-muted-foreground/30 size-2 rounded-full" />
        </div>
        <span className="text-muted-foreground bg-muted/50 mx-auto max-w-[70%] truncate rounded px-3 py-0.5 text-[10px]">
          {project.url}
        </span>
        <span className="w-9" aria-hidden />
      </div>
      <div className="overflow-hidden">
        <img
          src={shot.image}
          alt={`Prévia do projeto ${project.title}: ${shot.label}`}
          width={shot.size[0]}
          height={shot.size[1]}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </a>
  )
}

function TerminalFrame({ project }: { project: Project }) {
  return (
    <Terminal className="bg-card h-auto max-h-none max-w-none rounded-lg text-sm">
      {(project.terminal ?? []).map((line, i) =>
        line.type === "cmd" ? (
          <TypingAnimation key={i} className="text-green-500">
            {`$ ${line.text}`}
          </TypingAnimation>
        ) : (
          <AnimatedSpan key={i} className="text-muted-foreground">
            {line.text}
          </AnimatedSpan>
        ),
      )}
    </Terminal>
  )
}

function ScreenshotSwitcher({ project }: { project: Project }) {
  const shots: Screenshot[] = [
    { label: project.imageLabel ?? "Principal", image: project.image!, size: project.size! },
    ...(project.more ?? []),
  ]
  const [index, setIndex] = useState(0)

  return (
    <div className="space-y-2">
      <BrowserFrame project={project} shot={shots[index]} />
      {shots.length > 1 && (
        <div className="flex gap-1" role="group" aria-label={`Telas de ${project.title}`}>
          {shots.map((shot, i) => (
            <button
              key={shot.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "focus-visible:ring-ring/50 cursor-pointer rounded px-2 py-1 text-xs transition-colors outline-none focus-visible:ring-[3px]",
                i === index ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {shot.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ProjectDetail({ project }: { project: Project }) {
  return (
    <motion.div
      key={project.title}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="min-w-0 space-y-4 md:min-h-[34rem]"
    >
      {project.terminal ? <TerminalFrame project={project} /> : <ScreenshotSwitcher project={project} />}

      <div className="space-y-1">
        <h3 className="text-base font-semibold tracking-tight">{project.title}</h3>
        <p className="text-muted-foreground text-sm">{project.description}</p>
      </div>

      <div className="flex gap-2">
        <Button asChild size="sm">
          <a href={project.projectLink} target="_blank" rel="noopener noreferrer">
            <ExternalLink />
            Ver projeto
          </a>
        </Button>
        {project.repoLink ? (
          <Button asChild variant="outline" size="sm">
            <a href={project.repoLink} target="_blank" rel="noopener noreferrer">
              <FaGithub />
              Repositório
            </a>
          </Button>
        ) : (
          <Button variant="outline" size="sm" disabled>
            <FaGithub />
            Privado
          </Button>
        )}
      </div>
    </motion.div>
  )
}

/** Tempo que cada projeto fica na tela enquanto ninguém interage. */
const AUTOPLAY_MS = 6000

export function Projects() {
  const [index, setIndex] = useState(0)
  // Qualquer interação desliga o autoplay de vez. Quem prefere menos movimento nem começa.
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const [inView, setInView] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const running = playing && inView
  const project = projects[index]

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 })
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % projects.length), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [index, running])

  // Mantém o item ativo visível dentro da lista, sem rolar a página.
  useEffect(() => {
    const list = listRef.current
    const item = list?.querySelectorAll("button")[index]
    if (!list || !item) return
    list.scrollTo({
      top: item.offsetTop - (list.clientHeight - item.offsetHeight) / 2,
      left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
      behavior: "smooth",
    })
  }, [index])

  // Já deixa a imagem do próximo projeto no cache.
  useEffect(() => {
    const next = projects[(index + 1) % projects.length]
    if (next.image) new Image().src = next.image
  }, [index])

  const stop = () => setPlaying(false)

  return (
    <div
      ref={rootRef}
      onPointerDown={stop}
      onKeyDown={stop}
      onFocus={stop}
      onWheel={stop}
      className="grid gap-4 md:grid-cols-[10.5rem_minmax(0,1fr)] md:gap-6"
    >
      <ScrollArea
        viewportRef={listRef}
        role="group"
        aria-label="Projetos"
        viewportClassName="[&>div]:block! md:max-h-[30rem]"
      >
        <div className="flex gap-1 pb-2 md:flex-col md:pr-3 md:pb-0">
        {projects.map((p, i) => (
          <button
            key={p.title}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "focus-visible:ring-ring/50 relative shrink-0 cursor-pointer rounded-md px-3 py-1.5 text-left text-xs whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px] md:whitespace-normal",
              i === index ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
            )}
          >
            {p.title}
            {i === index && running && (
              <motion.span
                key={`progress-${index}`}
                aria-hidden
                className="bg-foreground/40 absolute inset-x-2 bottom-0 h-px origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
              />
            )}
          </button>
        ))}
        </div>
      </ScrollArea>

      <ProjectDetail key={project.title} project={project} />
    </div>
  )
}
