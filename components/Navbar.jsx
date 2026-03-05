'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar({ cartCount = 3, theme, onToggleDark }) {
  const [focused, setFocused] = useState(false);
  const { dark, bg, card, text, border } = theme;

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, fontFamily: "'DM Sans', sans-serif" }}>
      {/* Top announcement stripe */}
      <div style={{ background: '#1B5E20', color: 'rgba(255,255,255,0.9)', textAlign: 'center', padding: '8px', fontSize: '0.78rem', fontWeight: 600, letterSpacing: 0.4 }}>
        🚚 Livraison gratuite à Cotonou dès 50 000 FCFA &nbsp;·&nbsp; 📱 MTN Money & Moov Money acceptés &nbsp;·&nbsp; 🎁 -10% sur votre 1ère commande avec <strong>BENIN10</strong>
      </div>

      {/* Main bar */}
      <div style={{ background: dark ? '#0F1A0F' : '#fff', borderBottom: `1px solid ${border}`, padding: '0 32px', transition: 'background 0.4s' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 24, height: 76 }}>

          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.7rem', lineHeight: 1, letterSpacing: -0.5 }}>
              <span style={{ color: '#1B5E20' }}>BÉNIN</span><span style={{ color: '#C62828' }}>MARKET</span>
            </div>
            <div style={{ fontSize: '0.58rem', letterSpacing: 3.5, color: dark ? '#AAB8AA' : '#999', textAlign: 'center', marginTop: 2, fontWeight: 600 }}>
              COTONOU · BÉNIN
            </div>
          </Link>

          {/* Search */}
          <div style={{
            flex: 1,
            display: 'flex', alignItems: 'center',
            border: `2px solid ${focused ? '#1B5E20' : border}`,
            borderRadius: 14, overflow: 'hidden',
            background: dark ? '#1A2A1A' : (focused ? '#fff' : '#FAF8F5'),
            transition: 'all 0.25s',
            boxShadow: focused ? '0 0 0 4px rgba(27,94,32,0.12)' : 'none',
          }}>
            <span style={{ padding: '0 10px 0 16px', fontSize: '1rem' }}>🔍</span>
            <input
              type="text"
              placeholder="Meubles, robes, montres, chaussures..."
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              style={{ flex: 1, border: 'none', background: 'none', padding: '13px 0', fontSize: '0.92rem', outline: 'none', fontFamily: "'DM Sans', sans-serif", color: text }}
            />
            <button style={{ background: '#C62828', color: '#fff', border: 'none', padding: '0 26px', height: 52, fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.3, flexShrink: 0 }}>
              Rechercher
            </button>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 4, flexShrink: 0, alignItems: 'center' }}>
            {/* Dark mode toggle */}
            <button onClick={onToggleDark} title={dark ? 'Mode clair' : 'Mode sombre'} style={{
              width: 44, height: 44, borderRadius: 12,
              background: dark ? '#F9A825' : '#1B5E20',
              border: 'none', cursor: 'pointer',
              fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s', flexShrink: 0,
              boxShadow: dark ? '0 4px 12px rgba(249,168,37,0.4)' : '0 4px 12px rgba(27,94,32,0.3)',
            }}>
              {dark ? '☀️' : '🌙'}
            </button>

            <Link href="/favoris" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '8px 12px', borderRadius: 12, color: text, textDecoration: 'none' }}>
              <span style={{ fontSize: '1.2rem' }}>🤍</span>
              <span style={{ fontSize: '0.62rem', fontWeight: 600, color: dark ? '#AAB8AA' : '#666' }}>Favoris</span>
            </Link>

            <Link href="/compte" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '8px 12px', borderRadius: 12, color: text, textDecoration: 'none' }}>
              <span style={{ fontSize: '1.2rem' }}>👤</span>
              <span style={{ fontSize: '0.62rem', fontWeight: 600, color: dark ? '#AAB8AA' : '#666' }}>Compte</span>
            </Link>

            <Link href="/panier" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '8px 14px', borderRadius: 12, textDecoration: 'none', position: 'relative', background: dark ? '#2A1A1A' : '#FFF8E1' }}>
              <span style={{ fontSize: '1.2rem' }}>🛒</span>
              {cartCount > 0 && (
                <span style={{ position: 'absolute', top: 4, right: 8, background: '#C62828', color: '#fff', fontSize: '0.6rem', width: 17, height: 17, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, border: '2px solid ' + (dark ? '#0F1A0F' : '#fff') }}>
                  {cartCount}
                </span>
              )}
              <span style={{ fontSize: '0.62rem', fontWeight: 700, color: '#C62828' }}>Panier</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Category nav */}
      <nav style={{ background: '#1B5E20', borderBottom: '3px solid #F9A825' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', padding: '0 32px', overflowX: 'auto' }}>
          {[
            { href: '/categorie/meubles',    label: '🛋️ Meubles'    },
            { href: '/categorie/vetements',  label: '👗 Vêtements'  },
            { href: '/categorie/chaussures', label: '👟 Chaussures' },
            { href: '/categorie/montres',    label: '⌚ Montres'    },
            { href: '/nouveautes',           label: '✨ Nouveautés' },
            { href: '/promotions',           label: '🔥 Promotions' },
            { href: '/vendeurs',             label: '🏪 Vendeurs'   },
            { href: '/livraison',            label: '🚚 Livraison'  },
          ].map(item => (
            <Link key={item.href} href={item.href} style={{ color: 'rgba(255,255,255,0.88)', textDecoration: 'none', padding: '12px 18px', fontSize: '0.86rem', fontWeight: 600, whiteSpace: 'nowrap', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s', borderBottom: '3px solid transparent', marginBottom: -3 }}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
