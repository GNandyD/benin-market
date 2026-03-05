'use client';
import { useCart } from '../context/CartContext';
import Link from 'next/link';

function fmt(p) { return p.toLocaleString('fr-FR') + ' FCFA'; }

export default function CartDrawer() {
  const { items, removeItem, updateQty, totalItems, totalPrice, isOpen, setIsOpen } = useCart();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, backdropFilter: 'blur(4px)', transition: 'opacity 0.3s' }}
        />
      )}

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: 440, background: '#fff',
        zIndex: 1000, boxShadow: '-8px 0 40px rgba(0,0,0,0.15)',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column',
        fontFamily: "'DM Sans', sans-serif",
      }}>

        {/* Header */}
        <div style={{ padding: '24px 28px', borderBottom: '1px solid #F0EBE0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff' }}>
          <div>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.3rem', color: '#1B1B1B', marginBottom: 2 }}>
              Mon Panier
            </h2>
            <div style={{ fontSize: '0.78rem', color: '#999' }}>
              {totalItems === 0 ? 'Panier vide' : `${totalItems} article${totalItems > 1 ? 's' : ''}`}
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} style={{ width: 40, height: 40, borderRadius: '50%', background: '#F5F0E8', border: 'none', cursor: 'pointer', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}>
            ✕
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 28px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: '4rem', marginBottom: 16 }}>🛒</div>
              <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#1B1B1B', marginBottom: 8 }}>
                Votre panier est vide
              </div>
              <p style={{ fontSize: '0.88rem', color: '#999', marginBottom: 24 }}>
                Ajoutez des produits pour commencer vos achats
              </p>
              <button onClick={() => setIsOpen(false)} style={{ background: '#1B5E20', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: 12, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                Continuer mes achats
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {items.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, padding: '16px', background: '#F9F6F0', borderRadius: 16, border: '1px solid #E8E0D0' }}>
                  {/* Image */}
                  <div style={{ width: 80, height: 80, borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
                    <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1B1B1B', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#999', marginBottom: 8 }}>
                      {item.color && <span>Couleur : {item.color} &nbsp;·&nbsp; </span>}
                      {item.size && <span>Taille : {item.size}</span>}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      {/* Prix */}
                      <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '0.98rem', color: '#1B5E20' }}>
                        {fmt(item.price * item.qty)}
                      </div>
                      {/* Qty controls */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 0, background: '#fff', borderRadius: 10, border: '1.5px solid #E0D8CC', overflow: 'hidden' }}>
                        <button onClick={() => updateQty(item.id, item.color, item.size, item.qty - 1)} style={{ width: 32, height: 32, border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', color: '#C62828', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                        <span style={{ width: 28, textAlign: 'center', fontWeight: 800, fontSize: '0.88rem' }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.color, item.size, item.qty + 1)} style={{ width: 32, height: 32, border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', color: '#1B5E20', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                      </div>
                    </div>
                  </div>

                  {/* Delete */}
                  <button onClick={() => removeItem(item.id, item.color, item.size)} style={{ width: 28, height: 28, borderRadius: '50%', background: '#FFE8E8', border: 'none', cursor: 'pointer', fontSize: '0.75rem', color: '#C62828', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, alignSelf: 'flex-start' }}>
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '20px 28px', borderTop: '1px solid #F0EBE0', background: '#fff' }}>
            {/* Promo code */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input placeholder="Code promo..." style={{ flex: 1, border: '1.5px solid #E0D8CC', borderRadius: 10, padding: '10px 14px', fontSize: '0.85rem', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
              <button style={{ background: '#1B5E20', color: '#fff', border: 'none', padding: '0 16px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                OK
              </button>
            </div>

            {/* Totals */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#666', marginBottom: 8 }}>
                <span>Sous-total ({totalItems} articles)</span>
                <span>{fmt(totalPrice)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#666', marginBottom: 8 }}>
                <span>Livraison</span>
                <span style={{ color: '#1B5E20', fontWeight: 700 }}>
                  {totalPrice >= 50000 ? 'Gratuite 🎉' : '1 500 FCFA'}
                </span>
              </div>
              {totalPrice < 50000 && (
                <div style={{ background: '#FFF8E1', border: '1px solid #FFE082', borderRadius: 8, padding: '8px 12px', fontSize: '0.78rem', color: '#F57F17', marginBottom: 8 }}>
                  💡 Plus que {fmt(50000 - totalPrice)} pour la livraison gratuite !
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.1rem', color: '#1B1B1B', paddingTop: 12, borderTop: '2px solid #F0EBE0' }}>
                <span>Total</span>
                <span style={{ color: '#1B5E20' }}>{fmt(totalPrice + (totalPrice >= 50000 ? 0 : 1500))}</span>
              </div>
            </div>

            {/* CTA */}
            <Link href="/paiement" onClick={() => setIsOpen(false)} style={{ display: 'block', background: 'linear-gradient(135deg, #C62828, #B71C1C)', color: '#fff', textDecoration: 'none', padding: '16px', borderRadius: 14, fontWeight: 900, fontSize: '1rem', textAlign: 'center', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 6px 20px rgba(198,40,40,0.35)', marginBottom: 10, letterSpacing: 0.3 }}>
              Passer la commande →
            </Link>
            <button onClick={() => setIsOpen(false)} style={{ display: 'block', width: '100%', background: 'none', border: '2px solid #E0D8CC', color: '#666', padding: '12px', borderRadius: 12, fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
              Continuer mes achats
            </button>
          </div>
        )}
      </div>
    </>
  );
}
