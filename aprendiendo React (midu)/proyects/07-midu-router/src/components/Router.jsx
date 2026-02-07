import { Children, useEffect, useState } from 'react'
import { EVENTS } from '../utils/consts'
import { match } from 'path-to-regexp'
import { Route } from './Route'

export function Router ({ children, routes = [], defaultComponent: DefaultComponent = () => null }) {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(() => {
    const onLocationChange = () => {
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener(EVENTS.PUSHSTATE, onLocationChange)
    window.addEventListener(EVENTS.POPSTATE, onLocationChange)

    return () => {
      window.removeEventListener(EVENTS.PUSHSTATE, onLocationChange)
      window.removeEventListener(EVENTS.POPSTATE, onLocationChange)
    }
  }, [])

  let routeParams = {}

  const routesFromChildren = Children
    .toArray(children)
    .map(({ props, type }) => (type === Route ? props : null))
    .filter(Boolean)

  const routeToUse = routes.concat(routesFromChildren).filter(Boolean)

  const route = routeToUse.find(({ path }) => {
    if (path === currentPath) return true

    const matcher = match(path, { decode: decodeURIComponent })
    const matched = matcher(currentPath)

    if (!matched) return false

    routeParams = matched.params
    return true
  })

  const Page = route?.Component

  return Page
    ? <Page routeParams={routeParams} />
    : <DefaultComponent routeParams={routeParams} />
}
