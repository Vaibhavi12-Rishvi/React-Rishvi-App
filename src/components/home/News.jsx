import { Link } from 'react-router-dom'
import Icon from '../common/Icon'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import { news } from '../../data/home'
import './News.css'

function News() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Insights"
          title="Latest from"
          highlight="our blog"
          description="Practical guides on e-invoicing, Odoo and ecommerce operations."
        />

        <div className="news__grid">
          {news.map((post, index) => (
            <Reveal key={post.title} delay={index * 100}>
              <article className="news-card">
                <Link to={post.path} className="news-card__image">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </Link>
                <div className="news-card__body">
                  <span className="news-card__tag">{post.category}</span>
                  <h3>
                    <Link to={post.path}>{post.title}</Link>
                  </h3>
                  <Link to={post.path} className="news-card__more">
                    Read article <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default News
