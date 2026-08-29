import type { ComponentType, SVGProps } from 'react'

type SvgIcon = ComponentType<SVGProps<SVGSVGElement>>

function toCamelCase(value: string) {
  return value
    .replace(/[/\\]/g, '-')
    .replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())
}

function toMap<T>(modules: Record<string, T>, folder: 'svg' | 'img') {
  const marker = `/${folder}/`

  return Object.fromEntries(
    Object.entries(modules).map(([path, url]) => {
      const normalized = path.replace(/\\/g, '/')
      const index = normalized.lastIndexOf(marker)
      const relative = index >= 0 ? normalized.slice(index + marker.length) : normalized
      const name = toCamelCase(relative.replace(/\.[^.]+$/, ''))

      return [name, url]
    }),
  ) as Record<string, T>
}

const svgModules = import.meta.glob<SvgIcon>('../assets/svg/**/*.svg', {
  eager: true,
  query: '?react',
  import: 'default',
})

const imgModules = import.meta.glob<string>(
  '../assets/img/**/*.{png,jpg,jpeg,webp,gif,avif}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
)

export const icons = toMap(svgModules, 'svg')
export const images = toMap(imgModules, 'img')
