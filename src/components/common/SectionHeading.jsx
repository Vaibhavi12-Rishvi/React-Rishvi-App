import './SectionHeading.css'

// Eyebrow pill + bold title with a highlighted word + optional description
function SectionHeading({ eyebrow, title, highlight, description, align = 'center' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <span className="section-heading__eyebrow">{eyebrow}</span>
      <h2>
        {title} <mark>{highlight}</mark>
      </h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export default SectionHeading
