const values = [
  { number: '01', title: 'Good things take time', copy: 'We cook in rhythm with the season, giving every ingredient a little room to shine.' },
  { number: '02', title: 'Close to the source', copy: 'We believe the best meals begin with people who care about what they grow.' },
  { number: '03', title: 'Always room for one more', copy: 'Come as you are. Stay for one more course, one more story, one more cup.' },
]

export default function StorySection() {
  return (
    <section id="story" className="story-section section-wrap">
      <div className="story-images">
        <img className="story-image-main" src="/images/category-seasonal.png" alt="A colorful seasonal salad with fresh greens, fruit, seeds, and edible flowers" loading="lazy" />
        <img className="story-image-detail" src="/images/dish-dessert.png" alt="Chocolate tart with fresh raspberries, made for sharing" loading="lazy" />
        <span className="story-image-label">From the garden, with love</span>
      </div>
      <div className="story-copy">
        <p className="eyebrow">A TABLE WITH A STORY</p>
        <h2>Rooted in the good stuff. <em>Made for being together.</em></h2>
        <p className="story-intro">We think a restaurant should feel a little like coming home, only someone else does the dishes. Our kitchen follows the seasons, our table stays open, and there&apos;s always time for another story.</p>
        <div className="values-list">
          {values.map((value) => (
            <article className="value-item" key={value.number}>
              <span>{value.number}</span>
              <div><h3>{value.title}</h3><p>{value.copy}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
