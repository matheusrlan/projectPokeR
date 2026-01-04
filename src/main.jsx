import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ArrowPage } from './components/ArrowPages'
import { SearchBar } from './components/SearchBar'
import { Deck } from './components/Body'

const rootElement = document.querySelector('[data-js="root"]')

const root = createRoot(rootElement)

root.render(
  <StrictMode>
  <SearchBar />
  <Deck />
  <ArrowPage />
  </StrictMode>,
)
