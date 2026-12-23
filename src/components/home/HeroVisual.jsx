import './HeroVisual.css'

const stats = [
  { label: 'Orders synced today', value: '12,480', note: '+18% vs last week' },
  { label: 'API uptime', value: '99.98%', note: 'Stable' },
  { label: 'Active automations', value: '42', note: '3 added this month' },
]

const systems = [
  { name: 'Linnworks', status: 'Synced' },
  { name: 'Shopify', status: 'Synced' },
  { name: 'Odoo ERP', status: 'Syncing' },
  { name: 'Courier API', status: 'Synced' },
]

// smooth order-volume line, drawn in a 400 x 120 box
const LINE = 'M0 100 C30 98 45 82 75 82 C105 82 115 70 140 66 C165 62 175 66 200 50 C225 34 235 38 265 36 C295 34 300 30 330 24 C355 19 375 16 400 8'

// glowing dashboard mockup shown on the right of the hero
function HeroVisual() {
  return (
    <div className="visual" aria-hidden="true">
      <div className="visual__glow" />

      <div className="dash">
        <div className="dash__bar">
          <i /><i /><i />
          <span>Integration Hub · Overview</span>
        </div>

        <div className="dash__body">
          <div className="dash__nav">
            <b />
            <b /><b /><b />
          </div>

          <div className="dash__main">
            <div className="dash__stats">
              {stats.map((s) => (
                <div key={s.label} className="dash__stat">
                  <small>{s.label}</small>
                  <strong>{s.value}</strong>
                  <em>{s.note}</em>
                </div>
              ))}
            </div>

            <div className="dash__lower">
              <div className="dash__chart">
                <h4>Order volume · last 14 days</h4>
                <svg viewBox="0 0 400 120" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="dash-line" x1="0" x2="1">
                      <stop offset="0" stopColor="#2f6bff" />
                      <stop offset="0.6" stopColor="#7c5cff" />
                      <stop offset="1" stopColor="#e028ff" />
                    </linearGradient>
                    <linearGradient id="dash-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#2f6bff" stopOpacity="0.28" />
                      <stop offset="1" stopColor="#2f6bff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={`${LINE} L400 120 L0 120 Z`} fill="url(#dash-fill)" />
                  <path className="dash__line" d={LINE} fill="none" stroke="url(#dash-line)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="dash__dot" />
              </div>

              <div className="dash__systems">
                <h4>Connected systems</h4>
                {systems.map((s) => (
                  <div key={s.name} className="dash__row">
                    {s.name}
                    <span className={s.status === 'Syncing' ? 'is-syncing' : ''}>{s.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="visual__chip visual__chip--api">
        <strong>POST /api/orders</strong>
        <span>200 OK · 84 ms</span>
      </div>

      <div className="visual__chip visual__chip--deploy">
        <strong>Deployment successful</strong>
        <small>Production · just now</small>
      </div>
    </div>
  )
}

export default HeroVisual
