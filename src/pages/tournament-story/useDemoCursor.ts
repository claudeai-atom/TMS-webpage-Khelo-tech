import { useLayoutEffect, useState, type RefObject } from 'react'

/** Aim the demonstration at the actual rendered control at every viewport size. */
export function useDemoCursor(
  productRef: RefObject<HTMLElement | null>,
  selector: string,
  enabled: boolean,
) {
  const [position, setPosition] = useState({ left: 0, top: 0 })

  useLayoutEffect(() => {
    const product = productRef.current
    if (!enabled || !product) return
    const control = product.querySelector<HTMLElement>(selector)
      ?? product.querySelector<HTMLElement>('[data-tj-target="primary"]')
    if (!control) return

    const measure = () => {
      const stage = product.getBoundingClientRect()
      const target = control.getBoundingClientRect()
      if (!target.width || !target.height) return
      const left = Math.max(4, Math.min(stage.width - 28, target.left - stage.left + target.width * .58 - 4))
      const top = Math.max(4, Math.min(stage.height - 28, target.top - stage.top + target.height * .55 - 4))
      setPosition(previous => Math.abs(previous.left - left) < .5 && Math.abs(previous.top - top) < .5 ? previous : { left, top })
    }

    measure()
    // Shared-layout transitions may still be settling after the DOM is committed.
    const frame = window.requestAnimationFrame(measure)
    const settled = window.setTimeout(measure, 360)
    const observer = new ResizeObserver(measure)
    observer.observe(product)
    observer.observe(control)
    window.addEventListener('resize', measure)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(settled)
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [productRef, selector, enabled])

  return position
}
