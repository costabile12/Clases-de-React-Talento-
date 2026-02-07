// import AboutPage from './pages/About' // import estatico
// import HomePage from './pages/Home'
import { Router } from './components/Router'
import Page404 from './pages/404'
import SearchPage from './pages/Search'
import { Route } from './components/Route'
import { lazy, Suspense } from 'react'

const LazyHomePage = lazy(() => import('./pages/Home.jsx'))
const LazyAboutePage = lazy(() => import('./pages/About.jsx'))

const appRoutes = [
  {
    path: '/:lang/about',
    Component: LazyAboutePage
  },
  {
    path: '/search/:query',
    Component: SearchPage
  }

]

function App () {
  return (
    <main>
      <Suspense fallback={<div style={{ textAlign: 'center', fontFamily: '22px', fontWeight: 'bold' }}>Loading...</div>}>
        <Router routes={appRoutes} defaultComponent={Page404}>
          <Route path='/' Component={LazyHomePage} />
          <Route path='/about' Component={LazyAboutePage} />
        </Router>
      </Suspense>
    </main>
  )
}

export default App
