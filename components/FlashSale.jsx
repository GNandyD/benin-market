'use client';
import { useState, useEffect } from 'react';

const products = [
  { id: 'f1', name: 'Robe Wax Premium',   price: 18500, oldPrice: 35000, discount: 47, img: 'https://images.unsplash.com/photo-1558171813-1a5ee65fa0a2?w=300&q=70' },
  { id: 'f2', name: 'Sneakers Urban',      price: 22000, oldPrice: 42000, discount: 48, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=70' },
  { id: 'f3', name: 'Montre Gold Classic', price: 45000, oldPrice: 85000, discount: 47, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=70' },
  { id: 'f4', name: 'Canapé 3 Places',     price: 95000, oldPrice: 180000,discount: 47, img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=70' },
  { id: 'f5', name: 'Sac Cuir Marron',     price: 28000, oldPrice: 55000, discount: 49, img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=70' },
];

function fmt(p) { return p.toLocaleString('fr-FR') + ' F'; }

function useCountdown(s) {
  const [left, setLeft] = useState(s);
  useEffect(() => {
    const t = setInterval(() => setLeft(l => l > 0 ? l - 1 : 0), 1000);
    return () => clearInterval(t);
  }, []);
  return {
    h: String(Math.floor(left / 3600)).padStart(2, '0'),
    m: String(Math.floor((left % 3600) / 60)).padStart(2, '0'),
    s: String(left % 60).padStart(2, '0'),
  };
}

export default function FlashSale({ theme }) {
  const { h, m, s } = useCountdown(9240);

  return (
    <section style={{ padding: '56px 32px 0', maxWidth: 1280, margin: '0 auto' }}>
      {/* Header rouge */}
      <div style={{ background: 'linear-gradient(135deg, #B71C1C, #C62828)', borderRadius: '22px 22px 0 0', padding: '22px 32px', display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '2rem' }}>⚡</span>
          <div>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.3rem', color: '#fff', letterSpacing: 1 }}>FLASH SALE</div>
            <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.65)', fontFamily: "'DM Sans', sans-serif" }}>Offres limitées — Stock épuisé = offre terminée !</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 'auto' }}>
          <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', fontFamily: "'DM Sans', sans-serif" }}>Se termine dans :</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {[{ v: h, l: 'H' }, { v: m, l: 'M' }, { v: s, l: 'S' }].map(({ v, l }, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ background: '#fff', color: '#C62828', fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.3rem', padding: '5px 12px', borderRadius: 10, minWidth: 44, textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>{v}</span>
                <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.65rem', fontWeight: 700 }}>{l}</span>
                {i < 2 && <span style={{ color: '#F9A825', fontWeight: 900, fontSize: '1.4rem', margin: '0 2px' }}>:</span>}
              </span>
            ))}
          </div>
        </div>
        <a href="/flash-sale" style={{ color: '#F9A825', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', fontFamily: "'DM Sans', sans-serif", border: '1.5px solid #F9A825', padding: '7px 18px', borderRadius: 50 }}>
          Voir tout →
        </a>
      </div>

      {/* Products */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', border: `1px solid ${theme.border}`, borderTop: 'none', borderRadius: '0 0 22px 22px', overflow: 'hidden', background: theme.card }}>
        {products.map((p, i) => (
          <div key={p.id} style={{ borderRight: i < products.length - 1 ? `1px solid ${theme.border}` : 'none', cursor: 'pointer', transition: 'all 0.25s' }}>
            <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
              <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', display: 'block' }} />
              <div style={{ position: 'absolute', top: 10, left: 10, background: '#C62828', color: '#fff', padding: '5px 12px', borderRadius: 50, fontSize: '0.75rem', fontWeight: 900, fontFamily: "'DM Sans', sans-serif", boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                -{p.discount}%
              </div>
            </div>
            <div style={{ padding: '16px 18px', background: theme.card }}>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 8, color: theme.text, fontFamily: "'DM Sans', sans-serif", overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
                <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.05rem', color: '#C62828' }}>{fmt(p.price)}</span>
                <span style={{ fontSize: '0.78rem', color: theme.muted, textDecoration: 'line-through' }}>{fmt(p.oldPrice)}</span>
              </div>
              <div style={{ height: 4, background: theme.border, borderRadius: 2, marginBottom: 6, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '32%', background: 'linear-gradient(90deg, #F9A825, #C62828)', borderRadius: 2 }} />
              </div>
              <div style={{ fontSize: '0.7rem', color: '#C62828', fontWeight: 700, marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>⚡ Stock limité</div>
              <button style={{ width: '100%', background: '#1B5E20', color: '#fff', border: 'none', padding: '11px', borderRadius: 12, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif', transition: 'background 0.2s'" }}>
                + Ajouter au panier
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
