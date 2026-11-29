export default function ProductCard({ product, isFavorite, onToggleFavorite }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
        <button
          className={`heart-button ${isFavorite ? 'is-favorite' : ''}`}
          onClick={onToggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 title={product.title}>{product.title}</h3>
        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>
          <span className="rating">★ {product.rating?.rate ?? '—'}</span>
        </div>
      </div>
    </article>
  )
}
