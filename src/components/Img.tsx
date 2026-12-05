import { useEffect, useRef, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { photos, type PhotoKey } from '../data/images'
import local from '../data/local-images.json'

const localSet = local as Record<string, string>

function url(src: string, w: number) {
  return src.includes('unsplash') ? `${src}?auto=format&fit=crop&q=75&w=${w}` : `${src}?width=${w}`
}

export default function Img({ k, sizes = '100vw', className = '', eager = false }: { k: PhotoKey; sizes?: string; className?: string; eager?: boolean }) {
  const p = photos[k]
  const [state, setState] = useState<'loading' | 'ok' | 'error'>('loading')
  const ref = useRef<HTMLImageElement>(null)
  const file = localSet[k]
  useEffect(() => {
    const el = ref.current
    if (el?.complete) setState(el.naturalWidth ? 'ok' : 'error')
  }, [k])

  return (
    <span className="absolute inset-0 block overflow-hidden bg-linear-to-br from-ocean-2 to-ocean">
      {state === 'loading' && <span aria-hidden className="absolute inset-0 animate-pulse bg-white/10" />}
      {state === 'error' ? (
        <span role="img" aria-label={p.alt} className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-xs text-white/70">
          <ImageOff size={22} aria-hidden /> Зураг ачаалагдсангүй: {p.alt}
        </span>
      ) : (
        <img
          ref={ref}
          src={file ?? url(p.src, 1200)}
          srcSet={file ? undefined : [480, 800, 1200, 1800, 2400].map((w) => `${url(p.src, w)} ${w}w`).join(', ')}
          sizes={sizes} alt={p.alt} decoding="async"
          loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'}
          onLoad={() => setState('ok')} onError={() => setState('error')}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'} ${className}`}
        />
      )}
    </span>
  )
}
