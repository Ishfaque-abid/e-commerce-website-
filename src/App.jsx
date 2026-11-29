import { useEffect, useMemo, useState } from 'react'
import ProductCard from './components/ProductCard.jsx'

const API_URL = 'https://fakestoreapi.com/products'

function readFavorites() {
  try {
    return JSON.parse(localStorage.getItem('product-favorites') || '[]')
  } catch {
    return []
  }
}

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [showFavorites, setShowFavorites] = useState(false)
  const [favorites, setFavorites] = useState(readFavorites)

  // Get products from the public API when the app first loads.
  useEffect(() => {
    async function getProducts() {
      try {
        setLoading(true)
        setError('')
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Could not load products. Please try again.')
        }

        const data = await response.json()
        setProducts(data)
      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    getProducts()
  }, [])

  // Save favorites whenever the favorites list changes.
  useEffect(() => {
    localStorage.setItem('product-favorites', JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(productId) {
    setFavorites(current =>
      current.includes(productId)
        ? current.filter(id => id !== productId)
        : [...current, productId]
    )
  }

  const categories = useMemo(
    () => ['all', ...new Set(products.map(product => product.category))],
    [products]
  )

  const visibleProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'all' || product.category === category
    const matchesFavorites = !showFavorites || favorites.includes(product.id)
    return matchesSearch && matchesCategory && matchesFavorites
  })

  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Product Explorer home">
          <span className="brand-mark">P</span>
          <span>Product<span className="brand-light">Explorer</span></span>
        </a>
        <button
          className={`favorite-filter ${showFavorites ? 'selected' : ''}`}
          onClick={() => setShowFavorites(value => !value)}
        >
          ♥ <span>{showFavorites ? 'Showing favorites' : 'My favorites'}</span>
          <span className="favorite-count">{favorites.length}</span>
        </button>
      </header>

      <section className="hero">
        <p className="eyebrow">DISCOVER SOMETHING GOOD</p>
        <h1>Find your next<br /><span>favorite thing.</span></h1>
        <p className="hero-copy">
          Explore products, search by name, and save the ones you love.
        </p>
        <div className="hero-note">
          <span className="live-dot" /> Live product data from FakeStore API
        </div>
      </section>

      <section className="catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2>{showFavorites ? 'Your favorites' : 'Explore products'}</h2>
          </div>
          {!loading && !error && (
            <span className="result-count">{visibleProducts.length} items</span>
          )}
        </div>

        <div className="toolbar">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
            {search && <button className="clear-search" onClick={() => setSearch('')} aria-label="Clear search">×</button>}
          </label>

          <select value={category} onChange={event => setCategory(event.target.value)}>
            {categories.map(item => (
              <option key={item} value={item}>
                {item === 'all' ? 'All categories' : item}
              </option>
            ))}
          </select>
        </div>

        {loading && (
          <div className="message">
            <div className="spinner" />
            <h3>Finding good things...</h3>
            <p>Loading products from the API.</p>
          </div>
        )}

        {error && (
          <div className="message error-message">
            <h3>We couldn't load the products.</h3>
            <p>{error}</p>
            <button className="retry-button" onClick={() => window.location.reload()}>Try again</button>
          </div>
        )}

        {!loading && !error && visibleProducts.length === 0 && (
          <div className="message">
            <h3>No products found</h3>
            <p>Try another search or category, or remove the favorites filter.</p>
            <button className="retry-button" onClick={() => {
              setSearch('')
              setCategory('all')
              setShowFavorites(false)
            }}>Show all products</button>
          </div>
        )}

        {!loading && !error && visibleProducts.length > 0 && (
          <div className="product-grid">
            {visibleProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={() => toggleFavorite(product.id)}
              />
            ))}
          </div>
        )}
      </section>

      <footer>
        <span>Product Explorer</span>
        <span>Built with React + Vite · Data from FakeStore API</span>
      </footer>
    </main>
  )
}
