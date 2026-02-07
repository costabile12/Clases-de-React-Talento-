import {type State, type Action, type FromLanguage, type Language} from '../types.d'
import { useReducer } from 'react'

// 1. CREATE A INITIAL STATE
const initialState: State = {
  fromLanguage: 'auto',
  toLanguage: 'en',
  fromText: '',
  result: '',
  loading: false
}

// 2. CREATE A REDUCER
function reducer (state: State, action: Action) {
  const {type} = action

  if (type === 'INTERCHANGE_LANGUAGES') {

    // logica de estado dentro del reducer
    //lo evitamos en los componentes
    if(state.fromLanguage === 'auto') return state

    return {
      ...state,
      fromLanguage: state.toLanguage,
      toLanguage: state.fromLanguage,
    }
  }

  if (type === 'SET_FROM_LANGUAGES') {
    return {
      ...state,
      fromLanguage: action.payload
    }
  }

  if (type === 'SET_TO_LANGUAGES') {
    return {
      ...state,
      fromLanguage: action.payload
    }
  }

  if (type === 'SET_FROM_TEXT') {
    return {
      ...state,
      fromText: action.payload,
      loading: true
    }
  }

  if (type === 'SET_RESULT') {
    return {
      ...state,
      loading: false,
      result: action.payload
    }
  }

  return state
}


export function useStore () {
    // 3. usar el hook useReducer
  const [{
    fromLanguage,
    toLanguage,
    fromText,
    result,
    loading
  }, dispatch] = useReducer(reducer,initialState)

  const interchangeLanguages = () => {
    dispatch({type:'INTERCHANGE_LANGUAGES'})
  }

  const setFromLanguage = (payload: FromLanguage) => {
    dispatch({type:'SET_FROM_LANGUAGES', payload})
  }

  
  const setToLanguage = (payload: Language) => {
    dispatch({type:'SET_TO_LANGUAGES', payload})
  }

    const setFromText = (payload: string) => {
    dispatch({type:'SET_FROM_TEXT', payload})
  }

  const setResult = (payload: string) => {
    dispatch({type:'SET_RESULT', payload})
  }


  return {
    fromLanguage,
    toLanguage,
    fromText,
    result,
    loading,
    interchangeLanguages,
    setFromLanguage,
    setToLanguage,
    setFromText,
    setResult


};
}