'use client';
import { useCart } from '../../../context/CartContext';
import { useState } from 'react';
import Link from 'next/link';

const product = {
  id: 'p1',
  name: 'Canapé Velours 3 Places — Collection Prestige',
  seller: 'MaStudio Bénin',
  sellerRating: 4.9,
  sellerSales: 342,
  price: 185000,
  oldPrice: 250000,
  rating: 4.8,
  reviews: 128,
  sold: 234,
  stock: 7,
  description: `Canapé 3 places en velours de haute qualité, fabriqué artisanalement à Cotonou par nos menuisiers partenaires. Structure en bois massif d'iroko, rembourrage haute densité pour un confort optimal. Disponible en 4 coloris, livraison montée à domicile incluse à Cotonou.`,
  features: [
    'Structure en bois massif iroko',
    'Velours haute qualité anti-taches',
    'Rembourrage haute densité 35kg/m³',
    'Livraison + montage inclus à Cotonou',
    'Garantie 2 ans pièces et main d\'œuvre',
  ],
  images: [
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=85',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=85',
    'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=700&q=85',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=700&q=85',
  ],
  colors: [
    { name: 'Vert Forêt',   hex: '#2E7D32' },
    { name: 'Rouge Bordeaux', hex: '#7B1818' },
    { name: 'Gris Anthracite', hex: '#37474F' },
    { name: 'Beige Naturel',  hex: '#D4C5A9' },
  ],
  sizes: ['Petit (2 places)', 'Standard (3 places)', 'Grand (4 places)', 'XL (5 places)'],
};

const relatedProducts = [
  { id: 'r1', name: 'Table Basse Iroko', price: 65000, img: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&q=75', seller: 'MaStudio Bénin' },
  { id: 'r2', name: 'Fauteuil Velours',  price: 85000, img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=75', seller: 'MaStudio Bénin' },
  { id: 'r3', name: 'Armoire 3 Portes',  price: 145000, img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&q=75', seller: 'Bois & Déco BJ' },
  { id: 'r4', name: 'Lit King Size',     price: 245000, img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=75', seller: 'Bois & Déco BJ' },
];

const reviews = [
  { name: 'Adjoua K.',   rating: 5, date: 'Il y a 3 jours',  comment: 'Canapé magnifique ! La qualité est vraiment au rendez-vous. Livraison rapide et montage inclus, je recommande vivement.', avatar: '👩🏾' },
  { name: 'Kofi M.',     rating: 5, date: 'Il y a 1 semaine', comment: 'Très belle pièce pour mon salon. Le velours est doux et résistant. MaStudio Bénin fait vraiment du bon travail.', avatar: '👨🏾' },
  { name: 'Aminata D.',  rating: 4, date: 'Il y a 2 semaines', comment: 'Bon rapport qualité/prix. La livraison a pris 2 jours mais le résultat est là. Je suis satisfaite.', avatar: '👩🏿' },
];

function fmt(p) { return p.toLocaleString('fr-FR') + ' FCFA'; }

export default function ProductPage() {
  const [activeImg,   setActiveImg]   = useState(0);
  const [activeColor, setActiveColor] = useState(0);
  const [activeSize,  setActiveSize]  = useState(1);
  const [qty,         setQty]         = useState(1);
  const [added,       setAdded]       = useState(false);
  const [liked,       setLiked]       = useState(false);
  const { addItem, setIsOpen } = useCart();
  const [activeTab,   setActiveTab]   = useState('description');

  function handleAddCart() {
  addItem({
    id: product.id,
    name: product.name,
    price: product.price,
    img: product.images[0],
    color: product.colors[activeColor].name,
    size: product.sizes[activeSize],
    qty: qty,
  });
  setAdded(true);
  setTimeout(() => setAdded(false), 2000);
}

  const discount = Math.round((1 - product.price / product.oldPrice) * 100);

  return (
    <main style={{ background: '#F5F0E8', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

      {/* Mini navbar */}
      <header style={{ background: '#fff', borderBottom: '1px solid #E8E0D0', padding: '0 32px', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 24, height: 68 }}>
          <Link href="/" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.4rem', textDecoration: 'none' }}>
            <span style={{ color: '#1B5E20' }}>BÉNIN</span><span style={{ color: '#C62828' }}>MARKET</span>
          </Link>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#999', fontFamily: "'DM Sans', sans-serif" }}>
            <Link href="/" style={{ color: '#1B5E20', textDecoration: 'none', fontWeight: 600 }}>Accueil</Link>
            <span>›</span>
            <Link href="/categorie/meubles" style={{ color: '#1B5E20', textDecoration: 'none', fontWeight: 600 }}>Meubles</Link>
            <span>›</span>
            <span style={{ color: '#666' }}>Canapé Velours 3 Places</span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 12 }}>
            <Link href="/panier" style={{ background: '#C62828', color: '#fff', textDecoration: 'none', padding: '8px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem' }}>
              🛒 Panier (3)
            </Link>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '36px 32px' }}>

        {/* Main product grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 480px', gap: 48, marginBottom: 60 }}>

          {/* LEFT — Gallery */}
          <div>
            {/* Main image */}
            <div style={{ borderRadius: 24, overflow: 'hidden', marginBottom: 16, position: 'relative', background: '#fff', boxShadow: '0 8px 40px rgba(0,0,0,0.10)' }}>
              <img
                src={product.images[activeImg]}
                alt={product.name}
                style={{ width: '100%', height: 480, objectFit: 'cover', display: 'block', transition: 'opacity 0.3s' }}
              />
              {/* Discount badge */}
              <div style={{ position: 'absolute', top: 20, left: 20, background: '#C62828', color: '#fff', padding: '8px 16px', borderRadius: 50, fontWeight: 900, fontSize: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                -{discount}%
              </div>
              {/* Like button */}
              <button onClick={() => setLiked(!liked)} style={{ position: 'absolute', top: 20, right: 20, width: 48, height: 48, borderRadius: '50%', background: liked ? '#FFF0F0' : 'rgba(255,255,255,0.95)', border: liked ? '2px solid #C62828' : 'none', cursor: 'pointer', fontSize: '1.3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.12)', transition: 'all 0.2s' }}>
                {liked ? '❤️' : '🤍'}
              </button>
              {/* Stock warning */}
              {product.stock <= 10 && (
                <div style={{ position: 'absolute', bottom: 20, left: 20, background: 'rgba(0,0,0,0.75)', color: '#F9A825', padding: '6px 14px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 700, backdropFilter: 'blur(8px)' }}>
                  ⚡ Plus que {product.stock} en stock !
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {product.images.map((img, i) => (
                <div key={i} onClick={() => setActiveImg(i)} style={{ borderRadius: 14, overflow: 'hidden', cursor: 'pointer', border: `3px solid ${activeImg === i ? '#1B5E20' : 'transparent'}`, transition: 'all 0.2s', boxShadow: activeImg === i ? '0 4px 16px rgba(27,94,32,0.3)' : '0 2px 8px rgba(0,0,0,0.08)' }}>
                  <img src={img} alt="" style={{ width: '100%', height: 90, objectFit: 'cover', display: 'block', opacity: activeImg === i ? 1 : 0.65, transition: 'opacity 0.2s' }} />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Product info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>

            {/* Seller */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#1B5E20', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1rem' }}>🏪</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1B5E20' }}>{product.seller}</div>
                <div style={{ fontSize: '0.72rem', color: '#999' }}>⭐ {product.sellerRating} · {product.sellerSales} ventes</div>
              </div>
              <div style={{ marginLeft: 'auto', background: '#E8F5E9', color: '#1B5E20', padding: '4px 12px', borderRadius: 50, fontSize: '0.72rem', fontWeight: 700 }}>
                ✓ Vendeur certifié
              </div>
            </div>

            {/* Name */}
            <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.7rem', color: '#1B1B1B', lineHeight: 1.15, marginBottom: 14 }}>
              {product.name}
            </h1>

            {/* Rating row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid #E8E0D0' }}>
              <div style={{ display: 'flex', gap: 2 }}>
                {[1,2,3,4,5].map(i => (
                  <span key={i} style={{ color: i <= Math.floor(product.rating) ? '#F9A825' : '#E0E0E0', fontSize: '1rem' }}>★</span>
                ))}
              </div>
              <span style={{ fontWeight: 800, fontSize: '0.92rem' }}>{product.rating}</span>
              <span style={{ color: '#999', fontSize: '0.85rem' }}>({product.reviews} avis)</span>
              <span style={{ color: '#999', fontSize: '0.85rem' }}>· {product.sold} vendus</span>
            </div>

            {/* Price */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '2.2rem', color: '#1B5E20' }}>
                  {fmt(product.price)}
                </span>
                <span style={{ fontSize: '1.1rem', color: '#BBB', textDecoration: 'line-through' }}>
                  {fmt(product.oldPrice)}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <span style={{ background: '#FFF3E0', color: '#E65100', padding: '4px 12px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 800 }}>
                  Vous économisez {fmt(product.oldPrice - product.price)}
                </span>
                <span style={{ background: '#E8F5E9', color: '#1B5E20', padding: '4px 12px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 700 }}>
                  ✓ En stock ({product.stock} restants)
                </span>
              </div>
            </div>

            {/* Colors */}
            <div style={{ marginBottom: 22 }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 10, color: '#1B1B1B' }}>
                Couleur : <span style={{ color: '#1B5E20' }}>{product.colors[activeColor].name}</span>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {product.colors.map((c, i) => (
                  <button key={i} onClick={() => setActiveColor(i)} title={c.name} style={{ width: 36, height: 36, borderRadius: '50%', background: c.hex, border: `3px solid ${activeColor === i ? '#1B1B1B' : 'transparent'}`, outline: activeColor === i ? '2px solid #1B1B1B' : 'none', outlineOffset: 2, cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }} />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 10, color: '#1B1B1B' }}>
                Taille : <span style={{ color: '#1B5E20' }}>{product.sizes[activeSize]}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {product.sizes.map((s, i) => (
                  <button key={i} onClick={() => setActiveSize(i)} style={{ padding: '8px 16px', borderRadius: 10, border: `2px solid ${activeSize === i ? '#1B5E20' : '#E0D8CC'}`, background: activeSize === i ? '#1B5E20' : '#fff', color: activeSize === i ? '#fff' : '#555', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s', fontFamily: "'DM Sans', sans-serif", boxShadow: activeSize === i ? '0 4px 12px rgba(27,94,32,0.25)' : 'none' }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 10, color: '#1B1B1B' }}>Quantité</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 0, background: '#F5F0E8', borderRadius: 12, overflow: 'hidden', width: 'fit-content', border: '1px solid #E0D8CC' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 44, height: 44, border: 'none', background: 'none', fontSize: '1.3rem', cursor: 'pointer', color: '#1B5E20', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                <span style={{ width: 50, textAlign: 'center', fontWeight: 800, fontSize: '1rem', fontFamily: "'Sora', sans-serif" }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} style={{ width: 44, height: 44, border: 'none', background: 'none', fontSize: '1.3rem', cursor: 'pointer', color: '#1B5E20', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
              <button onClick={handleAddCart} style={{ flex: 1, background: added ? '#1B5E20' : '#C62828', color: '#fff', border: 'none', padding: '16px', borderRadius: 16, fontWeight: 900, fontSize: '1rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.3s', boxShadow: added ? '0 6px 20px rgba(27,94,32,0.4)' : '0 6px 20px rgba(198,40,40,0.4)', letterSpacing: 0.3 }}>
                {added ? '✓ Ajouté au panier !' : '🛒 Ajouter au panier'}
              </button>
              <button style={{ flex: 1, background: '#F9A825', color: '#1B1B1B', border: 'none', padding: '16px', borderRadius: 16, fontWeight: 900, fontSize: '1rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 6px 20px rgba(249,168,37,0.4)', letterSpacing: 0.3 }}>
                ⚡ Acheter maintenant
              </button>
            </div>

            {/* Delivery info */}
            <div style={{ background: '#F0F7F0', borderRadius: 16, padding: '18px 20px', border: '1px solid #C8E6C9' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1B5E20', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                🚚 Informations de livraison
              </div>
              {[
                { icon: '📍', text: 'Cotonou Centre', detail: 'Livraison en 24–48h · Gratuite' },
                { icon: '🏙️', text: 'Grand Cotonou', detail: 'Livraison en 48–72h · 1 500 FCFA' },
                { icon: '🗺️', text: 'Porto-Novo / Parakou', detail: 'Livraison en 3–5 jours · Sur devis' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: i < 2 ? 8 : 0 }}>
                  <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                  <span style={{ fontWeight: 600, fontSize: '0.82rem', color: '#1B1B1B', minWidth: 160 }}>{item.text}</span>
                  <span style={{ fontSize: '0.8rem', color: '#666' }}>{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs section */}
        <div style={{ background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', marginBottom: 60, border: '1px solid #E8E0D0' }}>
          {/* Tab headers */}
          <div style={{ display: 'flex', borderBottom: '2px solid #F0EBE0' }}>
            {[
              { id: 'description', label: '📋 Description' },
              { id: 'avis',        label: `⭐ Avis (${product.reviews})` },
              { id: 'livraison',   label: '🚚 Livraison & Retour' },
            ].map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: '18px 32px', border: 'none', background: 'none', fontWeight: 700, fontSize: '0.92rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", color: activeTab === t.id ? '#1B5E20' : '#888', borderBottom: `3px solid ${activeTab === t.id ? '#1B5E20' : 'transparent'}`, marginBottom: -2, transition: 'all 0.2s' }}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ padding: '32px' }}>
            {activeTab === 'description' && (
              <div>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', marginBottom: 24 }}>{product.description}</p>
                <h4 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: '1rem', marginBottom: 14, color: '#1B1B1B' }}>Caractéristiques :</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {product.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: '#F5F0E8', borderRadius: 10 }}>
                      <span style={{ color: '#1B5E20', fontWeight: 900, fontSize: '0.9rem' }}>✓</span>
                      <span style={{ fontSize: '0.85rem', color: '#444', fontWeight: 500 }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'avis' && (
              <div>
                {/* Rating summary */}
                <div style={{ display: 'flex', gap: 40, alignItems: 'center', marginBottom: 32, padding: 24, background: '#F5F0E8', borderRadius: 16 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '3.5rem', color: '#1B5E20', lineHeight: 1 }}>{product.rating}</div>
                    <div style={{ color: '#F9A825', fontSize: '1.2rem', margin: '6px 0' }}>★★★★★</div>
                    <div style={{ fontSize: '0.78rem', color: '#999' }}>{product.reviews} avis</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    {[5,4,3,2,1].map(star => (
                      <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        <span style={{ fontSize: '0.78rem', color: '#666', width: 16 }}>{star}</span>
                        <span style={{ color: '#F9A825', fontSize: '0.78rem' }}>★</span>
                        <div style={{ flex: 1, height: 8, background: '#E0D8CC', borderRadius: 4, overflow: 'hidden' }}>
                          <div style={{ height: '100%', background: '#F9A825', borderRadius: 4, width: star === 5 ? '75%' : star === 4 ? '18%' : star === 3 ? '5%' : '1%' }} />
                        </div>
                        <span style={{ fontSize: '0.75rem', color: '#999', width: 30 }}>{star === 5 ? '96' : star === 4 ? '23' : star === 3 ? '6' : '3'}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reviews list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {reviews.map((r, i) => (
                    <div key={i} style={{ padding: '20px 24px', background: '#F9F6F0', borderRadius: 16, border: '1px solid #E8E0D0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                        <div style={{ width: 42, height: 42, borderRadius: '50%', background: '#1B5E20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>{r.avatar}</div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1B1B1B' }}>{r.name}</div>
                          <div style={{ color: '#F9A825', fontSize: '0.82rem' }}>{'★'.repeat(r.rating)}</div>
                        </div>
                        <div style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#999' }}>{r.date}</div>
                      </div>
                      <p style={{ fontSize: '0.88rem', color: '#555', lineHeight: 1.65 }}>{r.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'livraison' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <div>
                  <h4 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, marginBottom: 16, color: '#1B1B1B', fontSize: '1rem' }}>🚚 Livraison</h4>
                  {[
                    ['Cotonou Centre',       '24–48h',    'Gratuite'],
                    ['Grand Cotonou',        '48–72h',    '1 500 FCFA'],
                    ['Porto-Novo',           '2–3 jours', '2 500 FCFA'],
                    ['Parakou',              '3–5 jours', '5 000 FCFA'],
                    ['Autres villes',        '5–7 jours', 'Sur devis'],
                  ].map(([zone, delai, prix]) => (
                    <div key={zone} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, padding: '10px 0', borderBottom: '1px solid #F0EBE0', fontSize: '0.85rem' }}>
                      <span style={{ fontWeight: 600, color: '#1B1B1B' }}>{zone}</span>
                      <span style={{ color: '#666' }}>{delai}</span>
                      <span style={{ fontWeight: 700, color: '#1B5E20' }}>{prix}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, marginBottom: 16, color: '#1B1B1B', fontSize: '1rem' }}>↩️ Politique de retour</h4>
                  {[
                    '7 jours pour retourner un article',
                    'Produit non conforme : remboursement complet',
                    'Frais de retour offerts si défaut produit',
                    'Remboursement sous 5–7 jours ouvrés',
                    'Contactez le support pour initier un retour',
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: '0.85rem', color: '#555' }}>
                      <span style={{ color: '#1B5E20', fontWeight: 900 }}>✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#C62828', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>VOUS AIMEREZ AUSSI</p>
              <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.6rem', color: '#1B1B1B' }}>Produits Similaires</h2>
            </div>
            <Link href="/categorie/meubles" style={{ color: '#1B5E20', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', border: '2px solid #1B5E20', padding: '8px 18px', borderRadius: 50 }}>
              Voir tout →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
            {relatedProducts.map(p => (
              <Link key={p.id} href={`/produit/${p.id}`} style={{ textDecoration: 'none', background: '#fff', borderRadius: 18, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', border: '1px solid #E8E0D0', transition: 'all 0.3s', display: 'block' }}>
                <div style={{ height: 180, overflow: 'hidden' }}>
                  <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s' }} />
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <div style={{ fontSize: '0.7rem', color: '#999', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>{p.seller}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1B1B1B', marginBottom: 8 }}>{p.name}</div>
                  <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1rem', color: '#1B5E20' }}>{p.price.toLocaleString('fr-FR')} FCFA</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
