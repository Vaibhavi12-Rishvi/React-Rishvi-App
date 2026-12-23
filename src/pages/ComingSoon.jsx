import Button from '../components/common/Button'
import './PageMessage.css'

function ComingSoon({ title }) {
  return (
    <section className="page-message container">
      <h1 className="gradient-text">{title}</h1>
      <p>This page is coming soon as part of the new Rishvi website.</p>
      <Button to="/">Back to Home</Button>
    </section>
  )
}

export default ComingSoon
