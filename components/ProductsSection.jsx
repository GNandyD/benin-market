'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getProducts, getFeaturedProducts, formatPrice } from '../data/products';

const tabs = [
  { id: 'all',        label: 'Tout voir'     },
  { id: 'meubles',    label: '🛋️ Meubles'   },
  { id: 'vetements',  label: '👗 Vêtements'  },
  { id: 'chaussures', label: '👟 Chaussures' },
  { id: 'montres',    label: '⌚ Montres'    },
];
function ProductCard({ p, theme }) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  return (
    <Link href={`/produit/${p.id}`} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', background: theme?.card || '#fff', borderRadius: 22, overflow: 'hidden', boxShadow: theme?.dark ? '0 4px 24px rgba(0,0,0,0.4)' : '0 4px 24px rgba(0,0,0,0.07)', border: `1px solid ${theme?.border || '#EEE8DF'}`, transition: 'all 0.3s', cursor: 'pointer' }}>
      <div style={{ height: 240, overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
        <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }} />
        {p.badge && (
          <div style={{ position: 'absolute', top: 14, left: 14, background: ['Nouveau', 'Meilleure vente', 'Luxe'].includes(p.badge) ? '#1B5E20' : '#C62828', color: '#fff', padding: '5px 13px', borderRadius: 50, fontSize: '0.72rem', fontWeight: 800, fontFamily: "'DM Sans', sans-serif", boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
            {p.badge}
          </div>
        )}
        <button onClick={e => { e.preventDefault(); setLiked(!liked); }} style={{ position: 'absolute', top: 12, right: 12, width: 38, height: 38, borderRadius: '50%', background: liked ? '#FFF0F0' : 'rgba(255,255,255,0.92)', border: liked ? '1.5px solid #C62828' : 'none', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.12)', transition: 'all 0.2s' }}>
          {liked ? '❤️' : '🤍'}
        </button>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent)', padding: '20px 16px 12px', display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={e => { e.preventDefault(); setAdded(true); setTimeout(() => setAdded(false), 1500); }} style={{ background: added ? '#1B5E20' : '#F9A825', color: added ? '#fff' : '#1B1B1B', border: 'none', padding: '8px 18px', borderRadius: 10, fontWeight: 800, fontSize: '0.82rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
            {added ? '✓ Ajouté' : '+ Panier'}
          </button>
        </div>
      </div>
      <div style={{ padding: '18px 20px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: '0.68rem', color: theme?.muted || '#999', fontFamily: "'DM Sans', sans-serif", fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 5 }}>{p.seller}</div>
        <div style={{ fontWeight: 700, fontSize: '0.98rem', color: theme?.text || '#1B1B1B', marginBottom: 10, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.35, flex: 1 }}>{p.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 14 }}>
          {[1,2,3,4,5].map(i => (
            <span key={i} style={{ color: i <= Math.floor(p.rating) ? '#F9A825' : (theme?.dark ? '#333' : '#E0E0E0'), fontSize: '0.88rem' }}>★</span>
          ))}
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: theme?.text || '#1B1B1B', fontFamily: "'DM Sans', sans-serif", marginLeft: 2 }}>{p.rating}</span>
          <span style={{ fontSize: '0.75rem', color: theme?.muted || '#AAA', fontFamily: "'DM Sans', sans-serif" }}>({p.reviews})</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${theme?.border || '#F0EBE0'}`, paddingTop: 14 }}>
          <div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.1rem', color: '#1B5E20' }}>{p.price?.toLocaleString('fr-FR')} FCFA</div>
            {p.old_price && <div style={{ fontSize: '0.78rem', color: theme?.muted || '#BBB', textDecoration: 'line-through', fontFamily: "'DM Sans', sans-serif" }}>{p.old_price?.toLocaleString('fr-FR')} FCFA</div>}
          </div>
          {p.old_price && (
            <div style={{ background: theme?.dark ? '#2A1A0A' : '#FFF3E0', color: '#E65100', padding: '4px 10px', borderRadius: 8, fontSize: '0.75rem', fontWeight: 800, fontFamily: "'DM Sans', sans-serif" }}>
              -{Math.round((1 - p.price / p.old_price) * 100)}%
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function ProductsSection({ theme }) {
  const [active, setActive] = useState('all');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = active === 'all'
        ? await getFeaturedProducts()
        : await getProducts(active);
      setProducts(data);
      setLoading(false);
    }
    load();
  }, [active]);

  return (
    <section style={{ padding: '56px 32px 0', maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
        <div>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#C62828', letterSpacing: 2.5, textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif", marginBottom: 8 }}>SÉLECTION DE LA SEMAINE</p>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '2rem', color: theme?.text || '#1B1B1B', lineHeight: 1.1 }}>
            Produits <span style={{ color: '#C62828' }}>Tendances</span>
          </h2>
        </div>
        <Link href="/catalogue" style={{ color: '#1B5E20', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', fontFamily: "'DM Sans', sans-serif", border: '2px solid #1B5E20', padding: '9px 20px', borderRadius: 50 }}>
          Voir tout →
        </Link>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32, overflowX: 'auto', paddingBottom: 4 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActive(t.id)} style={{ padding: '10px 22px', borderRadius: 50, border: '2px solid', borderColor: active === t.id ? '#1B5E20' : '#E0D8CC', background: active === t.id ? '#1B5E20' : (theme?.card || '#fff'), color: active === t.id ? '#fff' : (theme?.text || '#555'), fontSize: '0.88rem', fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.25s' }}>
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
          {[1,2,3,4,5,6].map(i => (
            <div key={i} style={{ background: theme?.card || '#fff', borderRadius: 22, height: 380, border: '1px solid #E8E0D0', animation: 'pulse 1.5s infinite' }} />
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
          {products.map(p => <ProductCard key={p.id} p={p} theme={theme} />)}
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: 44 }}>
        <Link href="/catalogue" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: `2px solid ${theme?.text || '#1B1B1B'}`, color: theme?.text || '#1B1B1B', padding: '14px 44px', borderRadius: 50, fontWeight: 800, fontSize: '0.95rem', textDecoration: 'none', fontFamily: "'DM Sans', sans-serif" }}>
          Voir tous les produits →
        </Link>
      </div>
    </section>
  );
}
