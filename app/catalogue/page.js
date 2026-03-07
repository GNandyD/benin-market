'use client';
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { supabase } from '../../lib/supabase';

function fmt(p) { return p?.toLocaleString('fr-FR') + ' FCFA'; }

const categories = [
  { id: 'all',        label: 'Tout',        emoji: '🛍️' },
  { id: 'meubles',    label: 'Meubles',     emoji: '🛋️' },
  { id: 'vetements',  label: 'Vêtements',   emoji: '👗' },
  { id: 'chaussures', label: 'Chaussures',  emoji: '👟' },
  { id: 'montres',    label: 'Montres',     emoji: '⌚' },
  { id: 'deco',       label: 'Décoration',  emoji: '🪴' },
];

const sortOptions = [
  { id: 'popular',   label: 'Plus populaires' },
  { id: 'price_asc', label: 'Prix croissant'  },
  { id: 'price_desc',label: 'Prix décroissant'},
  { id: 'rating',    label: 'Mieux notés'     },
  { id: 'newest',    label: 'Nouveautés'      },
];

function SkeletonCard() {
  return (
    <div style={{ background: '#fff', borderRadius: 22, overflow: 'hidden', border: '1px solid #E8E0D0' }}>
      <div style={{ height: 220, background: 'linear-gradient(90deg, #F0EBE0 25%, #FAF6F0 50%, #F0EBE0 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
      <div style={{ padding: '16px 18px' }}>
        <div style={{ height: 12, background: '#F0EBE0', borderRadius: 6, marginBottom: 10, width: '60%' }} />
        <div style={{ height: 16, background: '#F0EBE0', borderRadius: 6, marginBottom: 8 }} />
        <div style={{ height: 12, background: '#F0EBE0', borderRadius: 6, width: '40%' }} />
      </div>
    </div>
  );
}

function ProductCard({ p }) {
  const { addItem, setIsOpen } = useCart();
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  function handleAdd(e) {
    e.preventDefault();
    addItem({
      id: p.id, name: p.name, price: p.price,
      img: p.img, color: 'Standard', size: 'Standard', qty: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <Link href={`/produit/${p.id}`} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', background: '#fff', borderRadius: 22, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0', transition: 'all 0.3s' }}>
      <div style={{ height: 220, overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
        <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s' }} />
        {p.badge && (
          <div style={{ position: 'absolute', top: 12, left: 12, background: ['Nouveau', 'Meilleure vente', 'Luxe'].includes(p.badge) ? '#1B5E20' : '#C62828', color: '#fff', padding: '4px 12px', borderRadius: 50, fontSize: '0.7rem', fontWeight: 800, fontFamily: "'DM Sans', sans-serif" }}>
            {p.badge}
          </div>
        )}
        <button onClick={e => { e.preventDefault(); setLiked(!liked); }} style={{ position: 'absolute', top: 10, right: 10, width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.92)', border: 'none', cursor: 'pointer', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}>
          {liked ? '❤️' : '🤍'}
        </button>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)', padding: '16px 12px 10px', display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={handleAdd} style={{ background: added ? '#1B5E20' : '#F9A825', color: added ? '#fff' : '#1B1B1B', border: 'none', padding: '7px 16px', borderRadius: 10, fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s' }}>
            {added ? '✓ Ajouté' : '+ Panier'}
          </button>
        </div>
      </div>
      <div style={{ padding: '14px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: '0.65rem', color: '#999', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>{p.seller}</div>
        <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#1B1B1B', marginBottom: 8, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.3, flex: 1 }}>{p.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 10 }}>
          {[1,2,3,4,5].map(i => <span key={i} style={{ color: i <= Math.floor(p.rating) ? '#F9A825' : '#E0E0E0', fontSize: '0.82rem' }}>★</span>)}
          <span style={{ fontSize: '0.75rem', fontWeight: 700, marginLeft: 2, fontFamily: "'DM Sans', sans-serif" }}>{p.rating}</span>
          <span style={{ fontSize: '0.72rem', color: '#AAA', fontFamily: "'DM Sans', sans-serif" }}>({p.reviews})</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #F0EBE0', paddingTop: 10 }}>
          <div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1rem', color: '#1B5E20' }}>{fmt(p.price)}</div>
            {p.old_price && <div style={{ fontSize: '0.72rem', color: '#BBB', textDecoration: 'line-through' }}>{fmt(p.old_price)}</div>}
          </div>
          {p.old_price && (
            <div style={{ background: '#FFF3E0', color: '#E65100', padding: '3px 8px', borderRadius: 6, fontSize: '0.72rem', fontWeight: 800, fontFamily: "'DM Sans', sans-serif" }}>
              -{Math.round((1 - p.price / p.old_price) * 100)}%
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function CataloguePage() {
   const { totalItems, setIsOpen } = useCart();
  const [products, setProducts]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [category, setCategory]     = useState('all');
  const [sort, setSort]             = useState('popular');
  const [priceMax, setPriceMax]     = useState(500000);
  const [minRating, setMinRating]   = useState(0);
  const [showFilters, setShowFilters] = useState(true);

  // Charger tous les produits
  useEffect(() => {
    async function load() {
      setLoading(true);
      const { data } = await supabase.from('products').select('*');
      setProducts(data || []);
      setLoading(false);
    }
    load();
  }, []);

  // Filtrer + trier
  const filtered = useMemo(() => {
    let result = [...products];
    if (category !== 'all') result = result.filter(p => p.category === category);
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.seller.toLowerCase().includes(search.toLowerCase()));
    result = result.filter(p => p.price <= priceMax);
    result = result.filter(p => p.rating >= minRating);
    switch (sort) {
      case 'price_asc':  result.sort((a, b) => a.price - b.price); break;
      case 'price_desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating':     result.sort((a, b) => b.rating - a.rating); break;
      case 'newest':     result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)); break;
      default:           result.sort((a, b) => b.sold - a.sold);
    }
    return result;
  }, [products, category, search, sort, priceMax, minRating]);

  return (
    <main style={{ background: '#F5F0E8', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #E8E0D0', padding: '0 32px', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 20, height: 68 }}>
          <Link href="/" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.4rem', textDecoration: 'none', flexShrink: 0 }}>
            <span style={{ color: '#1B5E20' }}>BÉNIN</span><span style={{ color: '#C62828' }}>MARKET</span>
          </Link>
          {/* Search */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', border: '2px solid #E0D8CC', borderRadius: 12, overflow: 'hidden', background: '#FAF8F5' }}>
            <span style={{ padding: '0 10px 0 14px' }}>🔍</span>
            <input
              type="text"
              placeholder="Rechercher un produit, une marque..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ flex: 1, border: 'none', background: 'none', padding: '12px 0', fontSize: '0.92rem', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{ padding: '0 14px', background: 'none', border: 'none', cursor: 'pointer', color: '#999', fontSize: '1rem' }}>✕</button>
            )}
          </div>
          <button onClick={() => setIsOpen(true)} style={{ background: '#C62828', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif' }}>
  🛒 Panier {totalItems > 0 && `(${totalItems})`}
</button>
      </header>

      {/* Category tabs */}
      <div style={{ background: '#1B5E20', borderBottom: '3px solid #F9A825' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', padding: '0 32px', overflowX: 'auto' }}>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setCategory(cat.id)} style={{ color: category === cat.id ? '#F9A825' : 'rgba(255,255,255,0.8)', background: 'none', border: 'none', padding: '12px 18px', fontSize: '0.86rem', fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: "'DM Sans', sans-serif", borderBottom: `3px solid ${category === cat.id ? '#F9A825' : 'transparent'}`, marginBottom: -3, transition: 'all 0.2s' }}>
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '28px 32px', display: 'grid', gridTemplateColumns: showFilters ? '260px 1fr' : '1fr', gap: 28, alignItems: 'start' }}>

        {/* SIDEBAR FILTRES */}
        {showFilters && (
          <div style={{ background: '#fff', borderRadius: 22, padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0', position: 'sticky', top: 90 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '1rem', color: '#1B1B1B' }}>Filtres</h3>
              <button onClick={() => { setCategory('all'); setPriceMax(500000); setMinRating(0); setSort('popular'); setSearch(''); }} style={{ background: 'none', border: 'none', color: '#C62828', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                Réinitialiser
              </button>
            </div>

            {/* Prix max */}
            <div style={{ marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid #F0EBE0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#1B1B1B' }}>Prix maximum</span>
                <span style={{ fontWeight: 800, fontSize: '0.85rem', color: '#1B5E20', fontFamily: "'Sora', sans-serif" }}>{fmt(priceMax)}</span>
              </div>
              <input
                type="range" min="5000" max="500000" step="5000"
                value={priceMax} onChange={e => setPriceMax(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#1B5E20', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#999', marginTop: 4 }}>
                <span>5 000</span><span>500 000 FCFA</span>
              </div>
            </div>

            {/* Note minimum */}
            <div style={{ marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid #F0EBE0' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#1B1B1B', marginBottom: 12 }}>Note minimum</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[0, 3, 4, 4.5].map(r => (
                  <button key={r} onClick={() => setMinRating(r)} style={{ flex: 1, padding: '7px 4px', borderRadius: 10, border: `2px solid ${minRating === r ? '#1B5E20' : '#E0D8CC'}`, background: minRating === r ? '#1B5E20' : '#fff', color: minRating === r ? '#fff' : '#555', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                    {r === 0 ? 'Tout' : `${r}★`}
                  </button>
                ))}
              </div>
            </div>

            {/* Catégories */}
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#1B1B1B', marginBottom: 12 }}>Catégorie</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {categories.map(cat => (
                  <button key={cat.id} onClick={() => setCategory(cat.id)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 12, border: 'none', background: category === cat.id ? '#E8F5E9' : 'none', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontWeight: category === cat.id ? 700 : 400, color: category === cat.id ? '#1B5E20' : '#444', fontSize: '0.88rem', textAlign: 'left', transition: 'all 0.2s' }}>
                    <span>{cat.emoji}</span>
                    <span style={{ flex: 1 }}>{cat.label}</span>
                    {category === cat.id && <span style={{ color: '#1B5E20', fontWeight: 900 }}>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* GRILLE PRODUITS */}
        <div>
          {/* Toolbar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button onClick={() => setShowFilters(!showFilters)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 10, border: '1.5px solid #E0D8CC', background: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', fontFamily: "'DM Sans', sans-serif" }}>
                {showFilters ? '✕ Masquer filtres' : '⚙️ Filtres'}
              </button>
              <span style={{ fontSize: '0.85rem', color: '#999', fontFamily: "'DM Sans', sans-serif" }}>
                {loading ? '...' : `${filtered.length} produit${filtered.length > 1 ? 's' : ''} trouvé${filtered.length > 1 ? 's' : ''}`}
              </span>
            </div>
            {/* Sort */}
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ border: '1.5px solid #E0D8CC', borderRadius: 10, padding: '8px 14px', fontSize: '0.85rem', outline: 'none', fontFamily: "'DM Sans', sans-serif", background: '#fff', cursor: 'pointer', fontWeight: 600 }}>
              {sortOptions.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </div>

          {/* Active filters */}
          {(category !== 'all' || search || priceMax < 500000 || minRating > 0) && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              {category !== 'all' && (
                <span style={{ background: '#E8F5E9', color: '#1B5E20', padding: '4px 12px', borderRadius: 50, fontSize: '0.78rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {categories.find(c => c.id === category)?.emoji} {categories.find(c => c.id === category)?.label}
                  <button onClick={() => setCategory('all')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1B5E20', fontSize: '0.8rem', padding: 0, fontWeight: 900 }}>✕</button>
                </span>
              )}
              {search && (
                <span style={{ background: '#FFF8E1', color: '#F57F17', padding: '4px 12px', borderRadius: 50, fontSize: '0.78rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                  🔍 "{search}"
                  <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#F57F17', fontSize: '0.8rem', padding: 0, fontWeight: 900 }}>✕</button>
                </span>
              )}
              {priceMax < 500000 && (
                <span style={{ background: '#FCE4EC', color: '#C62828', padding: '4px 12px', borderRadius: 50, fontSize: '0.78rem', fontWeight: 700 }}>
                  Max {fmt(priceMax)}
                </span>
              )}
            </div>
          )}

          {/* Grid */}
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
              {[1,2,3,4,5,6].map(i => <SkeletonCard key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px', background: '#fff', borderRadius: 22, border: '1px solid #E8E0D0' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
              <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '1.2rem', color: '#1B1B1B', marginBottom: 8 }}>Aucun produit trouvé</h3>
              <p style={{ color: '#999', fontSize: '0.9rem', marginBottom: 20 }}>Essayez de modifier vos filtres</p>
              <button onClick={() => { setCategory('all'); setPriceMax(500000); setMinRating(0); setSearch(''); }} style={{ background: '#1B5E20', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: 12, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
              {filtered.map(p => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </main>
  );
}
