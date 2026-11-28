let supportsDisplayTransition

/**
 * Reliably detect discrete display transition support (guards Firefox bug 1882408).
 */
export function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  getComputedStyle(probe).display
  probe.style.display = 'none'
  supportsDisplayTransition = getComputedStyle(probe).display === 'block'
  probe.remove()
  return supportsDisplayTransition
}

export function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay())
}

/**
 * Animate a <dialog> out smoothly even when top-layer overlay/display transitions are unsupported.
 */
export async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '')
    const animations = dialog.getAnimations({ subtree: true })
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 2000)),
      ])
    }
    if (!dialog.hasAttribute('data-closing')) return
    dialog.removeAttribute('data-closing')
  }
  if (dialog.open) dialog.close()
}

/**
 * Light-dismiss fallback only where native <dialog closedby="any"> is unsupported.
 */
export function installClosedByFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return () => {}
  const outside = (e) => {
    const r = dialog.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
  }
  let pressedOutside = false
  const onDown = (e) => {
    pressedOutside = outside(e)
  }
  const onUp = (e) => {
    if (pressedOutside && outside(e)) closeTopLayer(dialog)
  }
  dialog.addEventListener('pointerdown', onDown)
  dialog.addEventListener('pointerup', onUp)
  return () => {
    dialog.removeEventListener('pointerdown', onDown)
    dialog.removeEventListener('pointerup', onUp)
  }
}
