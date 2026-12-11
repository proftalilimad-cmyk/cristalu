import { cn } from '@/lib/utils'

/**
 * Marque CRISTALU MAROC — logo officiel
 * Blanc (pour header sombre) / Noir (pour fond clair)
 */

export function LogoMark({ className, tone = 'dark' }: { className?: string; tone?: 'light' | 'dark' }) {
  const isLight = tone === 'light'
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center overflow-hidden rounded-lg shadow-[0_8px_22px_-14px_rgba(6,8,10,0.55)]',
        isLight ? 'border border-white/15 bg-white/10' : 'border border-ink-900/10 bg-white',
        className,
      )}
    >
      <img
        src={isLight ? '/images/logo-mark-white.png' : '/images/logo-mark.png'}
        alt=""
        aria-hidden
        width={1024}
        height={1024}
        decoding="async"
        className="h-full w-full object-contain p-[8%]"
      />
    </span>
  )
}

export function Logo({
  tone = 'dark',
  className,
}: {
  tone?: 'light' | 'dark'
  className?: string
}) {
  const isLight = tone === 'light'
  return (
    <span className={cn('group inline-flex items-center', className)}>
      <span
        className={cn(
          'inline-flex items-center overflow-hidden rounded-xl transition-transform duration-700 group-hover:-translate-y-0.5',
          isLight
            ? 'border border-white/15 bg-transparent shadow-none'
            : 'border border-white/70 bg-white shadow-[0_12px_32px_-18px_rgba(6,8,10,0.8)]',
        )}
      >
        <picture>
          <source
            type="image/webp"
            srcSet={
              isLight
                ? '/images/logo-cristalu-white-240.webp 240w, /images/logo-cristalu-white-360.webp 360w, /images/logo-cristalu-white-484.webp 484w, /images/logo-cristalu-white-720.webp 720w, /images/logo-cristalu-white-968.webp 968w'
                : '/images/logo-cristalu-240.webp 240w, /images/logo-cristalu-360.webp 360w, /images/logo-cristalu-484.webp 484w, /images/logo-cristalu-720.webp 720w, /images/logo-cristalu-968.webp 968w'
            }
            sizes="(max-width: 768px) 180px, 240px"
          />
          <img
            src={isLight ? '/images/logo-cristalu-white.png' : '/images/logo-cristalu.png'}
            srcSet={
              isLight
                ? '/images/logo-cristalu-white-484.png 484w, /images/logo-cristalu-white-968.png 968w'
                : '/images/logo-cristalu-484.png 484w, /images/logo-cristalu-968.png 968w'
            }
            sizes="(max-width: 768px) 180px, 240px"
            alt="CRISTALU MAROC"
            width={484}
            height={96}
            decoding="async"
            fetchPriority="high"
            className="h-8 w-auto px-2.5 py-2 md:h-9"
          />
        </picture>
      </span>
    </span>
  )
}
