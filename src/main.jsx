import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PrimerComponente from './PrimerComponente'
import SegundoComponente from './SegundoComponente'
import TercerComponente from './TercerComponente'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimerComponente/>
    <section className="seccion-cards">
      <TercerComponente/>
      <TercerComponente/>
      <TercerComponente/>
      <TercerComponente/>
    </section>
    <SegundoComponente/>
  </StrictMode>,
)
