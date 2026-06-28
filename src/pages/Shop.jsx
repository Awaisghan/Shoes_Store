import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown, Grid, List } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories, brands, priceRanges } from '../data/products';
import './Shop.css';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const q = searchParams.get('search');
    const cat = searchParams.get('category');
    if (q) setSearch(q);
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedBrand !== 'All') {
      result = result.filter(p => p.brand === selectedBrand);
    }

    if (selectedPrice) {
      result = result.filter(p => p.price >= selectedPrice.min && p.price <= selectedPrice.max);
    }

    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'newest': result.sort((a, b) => b.isNew - a.isNew); break;
      default: break;
    }

    return result;
  }, [search, selectedCategory, selectedBrand, selectedPrice, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedBrand('All');
    setSelectedPrice(null);
    setSortBy('default');
    setSearchParams({});
  };

  const hasFilters = search || selectedCategory !== 'All' || selectedBrand !== 'All' || selectedPrice || sortBy !== 'default';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <main className="shop-page">
      {/* Page Header */}
      <section className="shop-header">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-tag">Collection</div>
            <h1 className="shop-title">All Shoes</h1>
            <p className="shop-subtitle">Find your perfect pair from our premium collection</p>
          </motion.div>
        </div>
      </section>

      <div className="container shop-layout">
        {/* Sidebar Filters */}
        <AnimatePresence>
          {(showFilters || window.innerWidth >= 1024) && (
            <motion.aside
              className="filter-sidebar"
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="filter-header">
                <h3>Filters</h3>
                {hasFilters && (
                  <button onClick={clearFilters} className="clear-filters-btn">
                    Clear All <X size={14} />
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="filter-group">
                <h4 className="filter-group-title">Category</h4>
                <div className="filter-options">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="filter-group">
                <h4 className="filter-group-title">Brand</h4>
                <div className="filter-options">
                  {brands.map(brand => (
                    <button
                      key={brand}
                      className={`filter-chip ${selectedBrand === brand ? 'active' : ''}`}
                      onClick={() => setSelectedBrand(brand)}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="filter-group">
                <h4 className="filter-group-title">Price Range</h4>
                <div className="filter-options">
                  {priceRanges.map((range, i) => (
                    <button
                      key={i}
                      className={`filter-chip ${selectedPrice === range ? 'active' : ''}`}
                      onClick={() => setSelectedPrice(selectedPrice === range ? null : range)}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="shop-main">
          {/* Toolbar */}
          <div className="shop-toolbar">
            <div className="toolbar-left">
              {/* Search */}
              <div className="toolbar-search">
                <Search size={18} className="search-icon-inside" />
                <input
                  type="text"
                  placeholder="Search shoes, brands..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="toolbar-search-input"
                  aria-label="Search products"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="search-clear">
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Mobile Filter Toggle */}
              <button
                className="filter-toggle-btn"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal size={18} />
                Filters
                {hasFilters && <span className="filter-active-dot" />}
              </button>
            </div>

            <div className="toolbar-right">
              <span className="results-count">{filtered.length} products</span>

              {/* Sort */}
              <div className="sort-wrapper">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="sort-select"
                  aria-label="Sort products"
                >
                  <option value="default">Default</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Best Rated</option>
                  <option value="newest">Newest First</option>
                </select>
                <ChevronDown size={16} className="sort-icon" />
              </div>

              {/* View Mode */}
              <div className="view-mode-btns">
                <button onClick={() => setViewMode('grid')} className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`} aria-label="Grid view">
                  <Grid size={18} />
                </button>
                <button onClick={() => setViewMode('list')} className={`view-btn ${viewMode === 'list' ? 'active' : ''}`} aria-label="List view">
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {hasFilters && (
            <div className="active-filters">
              {search && <span className="active-filter-tag">Search: "{search}" <button onClick={() => setSearch('')}><X size={12} /></button></span>}
              {selectedCategory !== 'All' && <span className="active-filter-tag">{selectedCategory} <button onClick={() => setSelectedCategory('All')}><X size={12} /></button></span>}
              {selectedBrand !== 'All' && <span className="active-filter-tag">{selectedBrand} <button onClick={() => setSelectedBrand('All')}><X size={12} /></button></span>}
              {selectedPrice && <span className="active-filter-tag">{selectedPrice.label} <button onClick={() => setSelectedPrice(null)}><X size={12} /></button></span>}
            </div>
          )}

          {/* Products Grid */}
          {filtered.length === 0 ? (
            <motion.div className="no-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="no-results-icon">🔍</div>
              <h3>No shoes found</h3>
              <p>Try adjusting your search or filters</p>
              <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
            </motion.div>
          ) : (
            <motion.div
              className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              key={`${search}-${selectedCategory}-${selectedBrand}-${sortBy}`}
            >
              {filtered.map(product => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Shop;
