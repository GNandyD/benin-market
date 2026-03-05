'use client';
import { useState, useEffect } from 'react';

const banners = [
  {
    badge: '⚡ VENTE FLASH — SEMAINE DU WAX',
    title: 'La Mode',
    subtitle: 'Africaine Redéfinie',
    desc: 'Robes wax, boubous et tenues modernes — jusqu\'à -50% cette semaine',
    cta: 'Découvrir la collection',
    bg: '#1B5E20',
    img: 'https://images.unsplash.com/photo-1558171813-1a5ee65fa0a2?w=600&q=80',
  },
  {
    badge: '🛋️ NOUVEAUTÉ — COLLECTION 2026',
    title: 'Meubles',
    subtitle: 'Made in Bénin',
    desc: 'Canapés, lits et tables fabriqués par les meilleurs artisans béninois',
    cta: 'Explorer les meubles',
    bg: '#C62828',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
  },
  {
    badge: '⌚ PRESTIGE — MONTRES & ACCESSOIRES',
    title: 'Élégance',
    subtitle: 'à Votre Poignet',
    desc: 'Montres classiques et connectées — livraison express 24h à Cotonou',
    cta: 'Voir les montres',
    bg: '#1B5E20',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
  },
];

export default function HeroBanner({ theme }) {
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCur(c => (c + 1) % banners.length), 5000);
    return () => clearInterval(t);
  }, []);

  const b = banners[cur];

  return (
    <div style={{ background: theme.bg, padding: '28px 32px 0', maxWidth: 1280, margin: '0 auto', transition: 'background 0.4s' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 290px', gap: 20 }}>

        {/* Main Hero */}
        <div style={{
          borderRadius: 28, overflow: 'hidden', minHeight: 460,
          position: 'relative', background: b.bg,
          display: 'grid', gridTemplateColumns: '55% 45%',
          transition: 'background 0.8s ease',
        }}>
          {/* Text */}
          <div style={{ padding: '52px 52px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 3 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(249,168,37,0.18)', border: '1px solid rgba(249,168,37,0.45)', color: '#F9A825', padding: '6px 14px', borderRadius: 50, fontSize: '0.7rem', fontWeight: 700, letterSpacing: 1, marginBottom: 24, width: 'fit-content', fontFamily: "'DM Sans', sans-serif" }}>
              {b.badge}
            </div>
            <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '3.2rem', color: '#fff', lineHeight: 1.0, marginBottom: 8, letterSpacing: -1 }}>
              {b.title}
            </h1>
            <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '3.2rem', color: '#F9A825', lineHeight: 1.0, marginBottom: 24, letterSpacing: -1, fontStyle: 'italic' }}>
              {b.subtitle}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1rem', marginBottom: 36, lineHeight: 1.65, fontFamily: "'DM Sans', sans-serif", maxWidth: 340 }}>
              {b.desc}
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button style={{ background: '#F9A825', color: '#1B1B1B', border: 'none', padding: '15px 32px', borderRadius: 14, fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 8px 24px rgba(249,168,37,0.45)' }}>
                {b.cta} →
              </button>
              <button style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.25)', padding: '15px 24px', borderRadius: 14, fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                Voir les promos
              </button>
            </div>
            {/* Dots */}
            <div style={{ display: 'flex', gap: 8, marginTop: 40, alignItems: 'center' }}>
              {banners.map((_, i) => (
                <button key={i} onClick={() => setCur(i)} style={{ width: i === cur ? 32 : 8, height: 8, borderRadius: i === cur ? 4 : '50%', background: i === cur ? '#F9A825' : 'rgba(255,255,255,0.3)', border: 'none', cursor: 'pointer', transition: 'all 0.35s', padding: 0 }} />
              ))}
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', fontFamily: "'Sora', sans-serif", fontWeight: 700, marginLeft: 8 }}>0{cur+1} / 0{banners.length}</span>
            </div>
          </div>

          {/* Image */}
          <div style={{ position: 'relative', overflow: 'hidden' }}>
            <img key={cur} src={b.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(105deg, ${b.bg} 0%, transparent 45%)` }} />
          </div>

          {/* Bottom color bar — drapeau Bénin */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 5, background: 'linear-gradient(90deg, #1B5E20 33%, #F9A825 33%, #F9A825 66%, #C62828 66%)' }} />
        </div>

        {/* Side cards — seulement 2 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { bg: 'linear-gradient(145deg, #1B5E20, #2E7D32)', emoji: '🚚', title: 'Livraison Express', sub: 'Cotonou en 24–48h', detail: 'Gratuite dès 50 000 FCFA' },
            { bg: 'linear-gradient(145deg, #B71C1C, #C62828)', emoji: '🔐', title: 'Paiement Sécurisé', sub: 'MTN Money · Moov Money', detail: 'Espèces à la livraison' },
          ].map((card, i) => (
            <div key={i} style={{ background: card.bg, borderRadius: 22, padding: '28px 26px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer', position: 'relative', overflow: 'hidden', minHeight: 200 }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{card.emoji}</div>
              <div>
                <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '1.1rem', color: '#fff', marginBottom: 4 }}>{card.title}</div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>{card.sub}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>{card.detail}</div>
              </div>
              <div style={{ position: 'absolute', right: -24, top: -24, width: 120, height: 120, borderRadius: '50%', background: 'rgba(249,168,37,0.12)' }} />
              <div style={{ position: 'absolute', right: 16, bottom: 16, color: 'rgba(255,255,255,0.3)', fontSize: '1.2rem' }}>→</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
