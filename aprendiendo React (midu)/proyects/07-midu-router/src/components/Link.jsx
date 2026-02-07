import { EVENTS, BUTTONS } from '../utils/consts'

export function navigate (href) {
  window.history.pushState({}, '', href)
  // crear un evento personalizado
  const naviationEvent = new Event(EVENTS.PUSHSTATE)
  window.dispatchEvent(naviationEvent)
}

export function Link ({ target, to, ...props }) {
  const handleClick = (event) => {
    const isEventMain = event.button === BUTTONS.PRIMARY// left click
    const isModifiedEvent = event.metaKey || event.altKey || event.ctrlKey || event.shiftKey
    const isManagebleEvent = target === '_self' || target === undefined

    if (isEventMain && isManagebleEvent && !isModifiedEvent) {
      event.preventDefaoult()
      navigate(to) // navegacion con SPA
    }
  }
  return (
    <a onClick={handleClick} href={to} target={target} {...props} />
  )
}
