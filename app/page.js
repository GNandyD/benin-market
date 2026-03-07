'use client';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import CategoriesSection from '../components/CategoriesSection';
import FlashSale from '../components/FlashSale';
import ProductsSection from '../components/ProductsSection';
import Link from 'next/link';

export default function HomePage() {
  const [dark, setDark] = useState(false);
  const { setIsOpen } = useCart();

  const theme = {
    bg:     dark ? '#0F1A0F' : '#F5F0E8',
    card:   dark ? '#1A2A1A' : '#FFFFFF',
    text:   dark ? '#F0F0F0' : '#1B1B1B',
    muted:  dark ? '#AAB8AA' : '#666666',
    border: dark ? '#2A3A2A' : '#E8E0D0',
    dark,
  };

  return (
    <main style={{ background: theme.bg, minHeight: '100vh', transition: 'background 0.4s' }}>
      <Navbar theme={theme} onToggleDark={() => setDark(!dark)} />
      <HeroBanner theme={theme} />

      {/* Bande de confiance */}
      <div style={{ background: dark ? '#1A2A1A' : '#fff', borderBottom: `1px solid ${theme.border}`, borderTop: `1px solid ${theme.border}` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}>
          {[
            { icon: '🚚', title: 'Livraison rapide',     sub: 'Cotonou en 24–48h'       },
            { icon: '🔒', title: 'Paiement sécurisé',    sub: 'MTN Money & Moov Money'  },
            { icon: '↩️', title: 'Retour facile',        sub: '7 jours pour changer'    },
            { icon: '💬', title: 'Support WhatsApp',     sub: 'Réponse en moins d\'1h'  },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '20px 24px', borderRight: i < 3 ? `1px solid ${theme.border}` : 'none' }}>
              <span style={{ fontSize: '1.8rem' }}>{item.icon}</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.88rem', color: theme.text, fontFamily: "'DM Sans', sans-serif" }}>{item.title}</div>
                <div style={{ fontSize: '0.75rem', color: theme.muted, fontFamily: "'DM Sans', sans-serif" }}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CategoriesSection theme={theme} />
      <FlashSale theme={theme} />
      <ProductsSection theme={theme} />

      {/* Section promotions */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '20px 32px 60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)', borderRadius: 24, padding: '40px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -20, bottom: -20, fontSize: '8rem', opacity: 0.15 }}>👗</div>
            <div style={{ background: '#F9A825', color: '#1B5E20', padding: '4px 14px', borderRadius: 50, fontSize: '0.72rem', fontWeight: 800, display: 'inline-block', marginBottom: 14, fontFamily: "'DM Sans', sans-serif" }}>
              NOUVELLE COLLECTION
            </div>
            <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.6rem', color: '#fff', marginBottom: 10, lineHeight: 1.2 }}>
              Mode Africaine<br />Printemps 2026
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', marginBottom: 20, fontFamily: "'DM Sans', sans-serif" }}>
              Robes wax, boubous et tenues modernes
            </p>
            <Link href="/catalogue?cat=vetements" style={{ background: '#fff', color: '#1B5E20', textDecoration: 'none', padding: '12px 24px', borderRadius: 12, fontWeight: 800, fontSize: '0.88rem', fontFamily: "'DM Sans', sans-serif", display: 'inline-block' }}>
              Découvrir →
            </Link>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #7B1818, #C62828)', borderRadius: 24, padding: '40px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -20, bottom: -20, fontSize: '8rem', opacity: 0.15 }}>⌚</div>
            <div style={{ background: '#F9A825', color: '#C62828', padding: '4px 14px', borderRadius: 50, fontSize: '0.72rem', fontWeight: 800, display: 'inline-block', marginBottom: 14, fontFamily: "'DM Sans', sans-serif" }}>
              JUSQU'À -40%
            </div>
            <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.6rem', color: '#fff', marginBottom: 10, lineHeight: 1.2 }}>
              Montres &<br />Bijoux de Luxe
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', marginBottom: 20, fontFamily: "'DM Sans', sans-serif" }}>
              Collection exclusive, livraison assurée
            </p>
            <Link href="/catalogue?cat=montres" style={{ background: '#fff', color: '#C62828', textDecoration: 'none', padding: '12px 24px', borderRadius: 12, fontWeight: 800, fontSize: '0.88rem', fontFamily: "'DM Sans', sans-serif", display: 'inline-block' }}>
              Voir les offres →
            </Link>
          </div>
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
                La première marketplace e-commerce du Bénin. Achetez en toute confiance avec livraison rapide à Cotonou.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[
                  { label: '📱 MTN Money', bg: '#FFD700', color: '#1B1B1B' },
                  { label: '📱 Moov Money', bg: '#0066CC', color: '#fff'   },
                  { label: '💵 Espèces',    bg: '#333',   color: '#fff'   },
                ].map(p => (
                  <span key={p.label} style={{ background: p.bg, color: p.color, padding: '5px 12px', borderRadius: 8, fontSize: '0.72rem', fontWeight: 700 }}>{p.label}</span>
                ))}
              </div>
            </div>
            {[
              { title: 'Acheter', links: [
                ['Meubles',    '/catalogue?cat=meubles'   ],
                ['Vêtements',  '/catalogue?cat=vetements' ],
                ['Chaussures', '/catalogue?cat=chaussures'],
                ['Montres',    '/catalogue?cat=montres'   ],
                ['Promotions', '/catalogue'               ],
              ]},
              { title: 'Mon compte', links: [
                ['Se connecter',     '/connexion'],
                ['Mes commandes',    '/connexion'],
                ['Mes favoris',      '/connexion'],
                ['Mes adresses',     '/connexion'],
              ]},
              { title: 'Aide', links: [
                ['Livraison',         '/catalogue'],
                ['Politique retour',  '/catalogue'],
                ['FAQ',               '/catalogue'],
                ['Nous contacter',    '/connexion'],
                ['Suivi commande',    '/connexion'],
              ]},
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 800, marginBottom: 18, fontFamily: "'Sora', sans-serif", borderBottom: '2px solid #F9A825', paddingBottom: 8, display: 'inline-block' }}>{col.title}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {col.links.map(([label, href]) => (
                    <Link key={label} href={href} style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>{label}</Link>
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
