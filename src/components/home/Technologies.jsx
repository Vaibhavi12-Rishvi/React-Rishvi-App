import { useState } from 'react'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import { techTabs } from '../../data/home'
import './Technologies.css'

function Technologies() {
  const [activeTab, setActiveTab] = useState(techTabs[0].label)
  const activeItems = techTabs.find((tab) => tab.label === activeTab).items

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Our stack"
          title="Technology we"
          highlight="build with"
          description="Modern, secure and scalable tools, chosen to fit the job."
        />

        <div className="tech__tabs" role="tablist">
          {techTabs.map((tab) => (
            <button
              key={tab.label}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.label}
              className={`tech__tab ${activeTab === tab.label ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.label)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Reveal>
          {/* key restarts the entrance animation whenever the tab changes */}
          <ul className="tech__grid" key={activeTab}>
            {activeItems.map((item) => (
              <li className="tech__card" key={item.name}>
                <img src={item.logo} alt={item.name} loading="lazy" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default Technologies
