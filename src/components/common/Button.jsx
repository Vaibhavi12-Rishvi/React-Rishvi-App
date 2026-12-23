import { Link } from 'react-router-dom'
import './Button.css'

// variant: 'primary' | 'outline'
function Button({ to, variant = 'primary', children, icon }) {
  return (
    <Link to={to} className={`btn btn--${variant}`}>
      {children}
      {icon}
    </Link>
  )
}

export default Button
