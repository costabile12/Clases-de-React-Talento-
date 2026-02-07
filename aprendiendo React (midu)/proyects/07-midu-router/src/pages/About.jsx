import { Link } from '../components/Link'

const i18n = {
  es: {
    description: '¡Hola! estoy creando un clon de react router.',
    title: 'Sobre nosotros',
    button: 'Ir al home'
  },
  en: {
    description: "Hello! I'm creating a React router clone.",
    title: 'About us',
    button: 'Go to home page'

  }
}

const useI18n = (lang) => {
  return i18n[lang] || i18n.en
}

export default function AboutPage ({ routeParams }) {
  const i18n = useI18n(routeParams.lang ?? 'es')

  return (
    <>
      <h1>{i18n.title}</h1>
      <p>{i18n.description}</p>
      <Link to='/'>{i18n.button}</Link>
    </>
  )
}
