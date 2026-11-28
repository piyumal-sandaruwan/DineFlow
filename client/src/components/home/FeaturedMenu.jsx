function formatPrice(price, currency = 'LKR') {
  if (typeof price !== 'number') return null
  return new Intl.NumberFormat('en-LK', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price)
}

function MenuCard({ item }) {
  const price = formatPrice(item.price, item.currency)

  return (
    <article className="menu-card">
      <div className="menu-card-image">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} loading="lazy" />
        ) : (
          <div className="image-unavailable" aria-label={`No photo available for ${item.name}`}><span aria-hidden="true">GT</span></div>
        )}
        {item.category?.name && <span className="menu-category-tag">{item.category.name}</span>}
      </div>
      <div className="menu-card-content">
        <div className="menu-card-title-row">
          <h3>{item.name}</h3>
          {price && <span className="menu-price">{price}</span>}
        </div>
        {item.description && <p>{item.description}</p>}
      </div>
    </article>
  )
}

export default function FeaturedMenu({ items, status, error }) {
  return (
    <section id="menu" className="featured-section">
      <div className="section-wrap">
        <div className="section-heading featured-heading">
          <div>
            <p className="eyebrow">STRAIGHT FROM OUR KITCHEN</p>
            <h2>A few <em>favorites.</em></h2>
          </div>
          <span className="menu-note">Season-led. Made with care.</span>
        </div>
        {status === 'loading' ? (
          <p className="content-message" role="status">Bringing the menu to the table…</p>
        ) : error ? (
          <p className="content-message" role="status">The menu isn&apos;t available just now. Please try again in a little while.</p>
        ) : items.length ? (
          <div className="menu-grid">
            {items.slice(0, 3).map((item) => <MenuCard key={item.id || item.slug} item={item} />)}
          </div>
        ) : (
          <p className="content-message">We&apos;re getting the menu ready. Check back soon for our latest favorites.</p>
        )}
      </div>
    </section>
  )
}
