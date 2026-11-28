function CategoryCard({ category, index }) {
  return (
    <article className="category-card">
      <span className="category-index">0{index + 1}</span>
      <div className="category-copy">
        <h3>{category.name}</h3>
        {category.description && <p>{category.description}</p>}
      </div>
      <span className="category-arrow" aria-hidden="true">↗</span>
    </article>
  )
}

export default function CategoryStrip({ categories, status, error }) {
  return (
    <section className="category-section section-wrap" aria-labelledby="category-heading">
      <div className="section-heading category-heading">
        <div>
          <p className="eyebrow">A GOOD PLACE TO START</p>
          <h2 id="category-heading">Something for <em>every appetite.</em></h2>
        </div>
        <p className="section-intro">A few of the things we love to make, changing with the season.</p>
      </div>
      {status === 'loading' ? (
        <p className="content-message" role="status">Finding what&apos;s fresh today…</p>
      ) : error ? (
        <p className="content-message" role="status">Our kitchen list is taking a moment. Please check back shortly.</p>
      ) : categories.length ? (
        <div className="category-grid">
          {categories.slice(0, 4).map((category, index) => <CategoryCard key={category.id || category.slug || category.name} category={category} index={index} />)}
        </div>
      ) : (
        <p className="content-message">Our menu is being prepared. Check back soon for what&apos;s cooking.</p>
      )}
    </section>
  )
}
