import { useInView } from '../../hooks/useInView'
import './Reveal.css'

// Fades and slides its children in when they scroll into view
function Reveal({ children, delay = 0, className = '' }) {
  const [ref, isVisible] = useInView()

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default Reveal
