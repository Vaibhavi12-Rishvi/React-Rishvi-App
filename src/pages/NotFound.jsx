import Button from '../components/common/Button'
import './PageMessage.css'

function NotFound() {
  return (
    <section className="page-message container">
      <h1 className="gradient-text">404</h1>
      <p>Sorry, we could not find the page you are looking for.</p>
      <Button to="/">Back to Home</Button>
    </section>
  )
}

export default NotFound
