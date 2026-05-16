export interface TimelineItem {
  title?: string
  date?: string
  description?: string
  color?: string
}

export interface InitOptions {
  container?: HTMLElement
  data?: TimelineItem[]
  width?: number
  backgroundColor?: string
  interval?: number
  autoScroll?: boolean
}

export default function init(options?: InitOptions): {
  container: HTMLElement
  play: () => void
  pause: () => void
  togglePlay: () => void
  goTo: (index: number) => void
  destroy: () => void
}
