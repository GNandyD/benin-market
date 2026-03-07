'use client';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import CategoriesSection from '../components/CategoriesSection';
import FlashSale from '../components/FlashSale';
import ProductsSection from '../components/ProductsSection';

export default function HomePage() {
  const [dark, setDark] = useState(false);
  const { setIsOpen } = useCart();
  const theme = {
    bg:       dark ? '#0F1A0F' : '#F5F0E8',
    card:     dark ? '#1A2A1A' : '#FFFFFF',
    text:     dark ? '#F0F0F0' : '#1B1B1B',
    muted:    dark ? '#AAB8AA' : '#666666',
    border:   dark ? '#2A3A2A' : '#E8E0D0',
    dark,
  };

  return (
    <main style={{ background: theme.bg, minHeight: '100vh', transition: 'background 0.4s' }}>
      <Navbar cartCount={3} theme={theme} onToggleDark={() => setDark(!dark)} />
      <HeroBanner theme={theme} />
      <CategoriesSection theme={theme} />
      <FlashSale theme={theme} />
      <ProductsSection theme={theme} />

      {/* Bandeau vendeur */}
      <div style={{ padding: '60px 32px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 40%, #C62828 100%)',
          borderRadius: 28, padding: '56px 64px',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 32, flexWrap: 'wrap',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', right: -60, top: -60, width: 300, height: 300, borderRadius: '50%', background: 'rgba(249,168,37,0.08)' }} />
          <div style={{ position: 'absolute', left: '40%', bottom: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ background: '#F9A825', color: '#1B5E20', padding: '5px 16px', borderRadius: 50, fontSize: '0.72rem', fontWeight: 800, display: 'inline-block', marginBottom: 16, fontFamily: "'DM Sans', sans-serif", letterSpacing: 1 }}>
              🏪 DEVENEZ PARTENAIRE — GRATUIT
            </div>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '2rem', color: '#fff', marginBottom: 10, lineHeight: 1.15 }}>
              Vous vendez à Cotonou ?<br />
              <span style={{ color: '#F9A825' }}>Vendez aussi en ligne.</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', maxWidth: 480, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.65 }}>
              Inscription gratuite. Commission uniquement sur vos ventes.<br />
              Rejoignez +200 vendeurs actifs sur BéninMarket.
            </p>
          </div>
          <a href="/vendeur/inscription" style={{
            background: '#F9A825', color: '#1B5E20',
            textDecoration: 'none', padding: '18px 44px',
            borderRadius: 16, fontWeight: 900, fontSize: '1.05rem',
            whiteSpace: 'nowrap', fontFamily: "'DM Sans', sans-serif",
            boxShadow: '0 8px 28px rgba(249,168,37,0.45)',
            position: 'relative', zIndex: 2, letterSpacing: 0.3,
          }}>
            Commencer gratuitement →
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: dark ? '#050D05' : '#0F1A0F', color: 'rgba(255,255,255,0.5)', padding: '56px 32px 28px', fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
            <div>
              <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.8rem', marginBottom: 14 }}>
                <span style={{ color: '#4CAF50' }}>BÉNIN</span><span style={{ color: '#F9A825' }}>MARKET</span>
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.75, maxWidth: 300, marginBottom: 20 }}>
                La première marketplace e-commerce du Bénin. Achetez et vendez meubles, vêtements, chaussures et montres en toute confiance.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[
                  { label: '📱 MTN Money', bg: '#FFD700', color: '#1B1B1B' },
                  { label: '📱 Moov Money', bg: '#0066CC', color: '#fff' },
                  { label: '💵 Espèces', bg: '#333', color: '#fff' },
                ].map(p => (
                  <span key={p.label} style={{ background: p.bg, color: p.color, padding: '5px 12px', borderRadius: 8, fontSize: '0.72rem', fontWeight: 700 }}>{p.label}</span>
                ))}
              </div>
            </div>
            {[
              { title: 'Acheter', links: ['Meubles', 'Vêtements', 'Chaussures', 'Montres', 'Promotions', 'Nouveautés'] },
              { title: 'Vendre', links: ['Devenir vendeur', 'Mon dashboard', 'Guide vendeur', 'Nos commissions', 'Support vendeur'] },
              { title: 'Aide', links: ['Livraison & délais', 'Politique retour', 'FAQ', 'Nous contacter', 'Suivi commande'] },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 800, marginBottom: 18, fontFamily: "'Sora', sans-serif", borderBottom: '2px solid #F9A825', paddingBottom: 8, display: 'inline-block' }}>{col.title}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {col.links.map(l => (
                    <span key={l} style={{ fontSize: '0.85rem', cursor: 'pointer', transition: 'color 0.2s' }}>{l}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ fontSize: '0.82rem' }}>© 2026 BéninMarket — 🇧🇯 Fièrement Made in Bénin</div>
            <div style={{ display: 'flex', gap: 10 }}>
              {['📘 Facebook', '📸 Instagram', '💬 WhatsApp'].map(s => (
                <span key={s} style={{ background: 'rgba(255,255,255,0.08)', padding: '7px 16px', borderRadius: 50, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
