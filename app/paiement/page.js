'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';

function fmt(p) { return p.toLocaleString('fr-FR') + ' FCFA'; }

const LIVRAISON = 1500;

export default function PaiementPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const livraison = totalPrice >= 50000 ? 0 : LIVRAISON;
  const total = totalPrice + livraison;

  const [step, setStep] = useState(1); // 1: infos, 2: paiement, 3: confirmation
  const [payMethod, setPayMethod] = useState('mtn');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    nom: '', prenom: '', telephone: '', email: '',
    adresse: '', ville: 'Cotonou', zone: 'centre',
  });

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handlePay() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
      clearCart();
    }, 2500);
  }

  const zones = [
    { id: 'centre', label: 'Cotonou Centre',  prix: 0,    delai: '24–48h' },
    { id: 'grand',  label: 'Grand Cotonou',   prix: 1500, delai: '48–72h' },
    { id: 'porto',  label: 'Porto-Novo',      prix: 2500, delai: '2–3 jours' },
    { id: 'parakou',label: 'Parakou',         prix: 5000, delai: '3–5 jours' },
  ];

  const selectedZone = zones.find(z => z.id === form.zone);
  const livraisonZone = totalPrice >= 50000 && form.zone === 'centre' ? 0 : (selectedZone?.prix || 0);
  const totalFinal = totalPrice + livraisonZone;

  // ===== ÉTAPE 3 : CONFIRMATION =====
  if (step === 3) {
    return (
      <main style={{ background: '#F5F0E8', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ background: '#fff', borderRadius: 28, padding: '56px 48px', maxWidth: 520, width: '100%', textAlign: 'center', boxShadow: '0 8px 40px rgba(0,0,0,0.10)' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#E8F5E9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '2.5rem' }}>✅</div>
          <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.8rem', color: '#1B1B1B', marginBottom: 12 }}>
            Commande confirmée !
          </h1>
          <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: 8 }}>
            Merci <strong>{form.prenom} {form.nom}</strong> ! Votre commande a bien été reçue.
          </p>
          <div style={{ background: '#F5F0E8', borderRadius: 14, padding: '16px 20px', margin: '24px 0', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.88rem' }}>
              <span style={{ color: '#666' }}>Numéro de commande</span>
              <span style={{ fontWeight: 800, color: '#1B5E20' }}>#BM{Date.now().toString().slice(-6)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.88rem' }}>
              <span style={{ color: '#666' }}>Montant payé</span>
              <span style={{ fontWeight: 800 }}>{fmt(totalFinal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
              <span style={{ color: '#666' }}>Livraison estimée</span>
              <span style={{ fontWeight: 700, color: '#1B5E20' }}>{selectedZone?.delai}</span>
            </div>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#999', marginBottom: 32 }}>
            Un SMS de confirmation sera envoyé au {form.telephone}
          </p>
          <Link href="/" style={{ display: 'block', background: '#1B5E20', color: '#fff', textDecoration: 'none', padding: '15px', borderRadius: 14, fontWeight: 800, fontSize: '0.95rem', fontFamily: "'DM Sans', sans-serif" }}>
            Retour à l'accueil
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ background: '#F5F0E8', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #E8E0D0', padding: '0 32px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          <Link href="/" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.4rem', textDecoration: 'none' }}>
            <span style={{ color: '#1B5E20' }}>BÉNIN</span><span style={{ color: '#C62828' }}>MARKET</span>
          </Link>
          {/* Steps */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {[
              { n: 1, label: 'Livraison' },
              { n: 2, label: 'Paiement' },
              { n: 3, label: 'Confirmation' },
            ].map((s, i) => (
              <span key={s.n} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', background: step >= s.n ? '#1B5E20' : '#E0D8CC', color: step >= s.n ? '#fff' : '#999', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 800 }}>{s.n}</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: step === s.n ? 700 : 400, color: step === s.n ? '#1B1B1B' : '#999' }}>{s.label}</span>
                </span>
                {i < 2 && <span style={{ color: '#CCC', fontSize: '0.8rem' }}>›</span>}
              </span>
            ))}
          </div>
          <Link href="/" style={{ fontSize: '0.85rem', color: '#999', textDecoration: 'none' }}>✕ Annuler</Link>
        </div>
      </header>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '36px 32px', display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, alignItems: 'start' }}>

        {/* LEFT — Formulaire */}
        <div>

          {/* ===== ÉTAPE 1 : LIVRAISON ===== */}
          {step === 1 && (
            <div style={{ background: '#fff', borderRadius: 24, padding: '32px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0' }}>
              <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '1.3rem', marginBottom: 28, color: '#1B1B1B', display: 'flex', alignItems: 'center', gap: 10 }}>
                📦 Informations de livraison
              </h2>

              {/* Nom / Prénom */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                {[
                  { name: 'nom',    label: 'Nom',    placeholder: 'Votre nom' },
                  { name: 'prenom', label: 'Prénom', placeholder: 'Votre prénom' },
                ].map(field => (
                  <div key={field.name}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#444', marginBottom: 6 }}>{field.label}</label>
                    <input name={field.name} value={form[field.name]} onChange={handleChange} placeholder={field.placeholder} style={{ width: '100%', border: '2px solid #E0D8CC', borderRadius: 12, padding: '12px 14px', fontSize: '0.92rem', outline: 'none', fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box', transition: 'border 0.2s' }} />
                  </div>
                ))}
              </div>

              {/* Téléphone / Email */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                {[
                  { name: 'telephone', label: 'Téléphone', placeholder: '+229 XX XX XX XX' },
                  { name: 'email',     label: 'Email (optionnel)', placeholder: 'votre@email.com' },
                ].map(field => (
                  <div key={field.name}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#444', marginBottom: 6 }}>{field.label}</label>
                    <input name={field.name} value={form[field.name]} onChange={handleChange} placeholder={field.placeholder} style={{ width: '100%', border: '2px solid #E0D8CC', borderRadius: 12, padding: '12px 14px', fontSize: '0.92rem', outline: 'none', fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }} />
                  </div>
                ))}
              </div>

              {/* Adresse */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#444', marginBottom: 6 }}>Adresse complète</label>
                <input name="adresse" value={form.adresse} onChange={handleChange} placeholder="Quartier, rue, point de repère..." style={{ width: '100%', border: '2px solid #E0D8CC', borderRadius: 12, padding: '12px 14px', fontSize: '0.92rem', outline: 'none', fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }} />
              </div>

              {/* Zone de livraison */}
              <div style={{ marginBottom: 28 }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#444', marginBottom: 10 }}>Zone de livraison</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {zones.map(z => (
                    <div key={z.id} onClick={() => setForm(f => ({ ...f, zone: z.id }))} style={{ padding: '14px 16px', borderRadius: 14, border: `2px solid ${form.zone === z.id ? '#1B5E20' : '#E0D8CC'}`, background: form.zone === z.id ? '#E8F5E9' : '#fff', cursor: 'pointer', transition: 'all 0.2s' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1B1B1B', marginBottom: 4 }}>{z.label}</div>
                      <div style={{ fontSize: '0.75rem', color: '#666' }}>⏱ {z.delai}</div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: z.prix === 0 && totalPrice >= 50000 ? '#1B5E20' : '#C62828', marginTop: 4 }}>
                        {z.prix === 0 && totalPrice >= 50000 ? '🎉 Gratuite' : z.prix === 0 ? 'Gratuite' : fmt(z.prix)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  if (!form.nom || !form.prenom || !form.telephone || !form.adresse) {
                    alert('Veuillez remplir tous les champs obligatoires');
                    return;
                  }
                  setStep(2);
                }}
                style={{ width: '100%', background: '#1B5E20', color: '#fff', border: 'none', padding: '16px', borderRadius: 14, fontWeight: 900, fontSize: '1rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 6px 20px rgba(27,94,32,0.3)' }}
              >
                Continuer vers le paiement →
              </button>
            </div>
          )}

          {/* ===== ÉTAPE 2 : PAIEMENT ===== */}
          {step === 2 && (
            <div style={{ background: '#fff', borderRadius: 24, padding: '32px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0' }}>
              <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: '#1B5E20', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', marginBottom: 20, fontFamily: "'DM Sans', sans-serif", display: 'flex', alignItems: 'center', gap: 6 }}>
                ← Modifier la livraison
              </button>

              <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '1.3rem', marginBottom: 8, color: '#1B1B1B' }}>
                💳 Mode de paiement
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#999', marginBottom: 24 }}>Choisissez votre méthode de paiement préférée</p>

              {/* Méthodes */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                {[
                  { id: 'mtn',      label: 'MTN Mobile Money',   sub: 'Paiement instantané via MTN MoMo',         emoji: '📱', color: '#FFD700', bg: '#FFFDE7' },
                  { id: 'moov',     label: 'Moov Money',         sub: 'Paiement instantané via Moov Flooz',       emoji: '📱', color: '#0066CC', bg: '#E3F2FD' },
                  { id: 'especes',  label: 'Espèces à la livraison', sub: 'Payez en cash à la réception',         emoji: '💵', color: '#2E7D32', bg: '#E8F5E9' },
                  { id: 'carte',    label: 'Carte bancaire',     sub: 'Visa, Mastercard — Paiement sécurisé',     emoji: '💳', color: '#7B1FA2', bg: '#F3E5F5' },
                ].map(method => (
                  <div key={method.id} onClick={() => setPayMethod(method.id)} style={{ padding: '16px 20px', borderRadius: 16, border: `2px solid ${payMethod === method.id ? method.color : '#E0D8CC'}`, background: payMethod === method.id ? method.bg : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 16, transition: 'all 0.2s' }}>
                    <span style={{ fontSize: '1.8rem' }}>{method.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#1B1B1B' }}>{method.label}</div>
                      <div style={{ fontSize: '0.78rem', color: '#888', marginTop: 2 }}>{method.sub}</div>
                    </div>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${payMethod === method.id ? method.color : '#CCC'}`, background: payMethod === method.id ? method.color : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {payMethod === method.id && <span style={{ color: '#fff', fontSize: '0.7rem', fontWeight: 900 }}>✓</span>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Champ numéro Mobile Money */}
              {(payMethod === 'mtn' || payMethod === 'moov') && (
                <div style={{ background: '#F9F6F0', borderRadius: 14, padding: '20px', marginBottom: 24, border: '1px solid #E8E0D0' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#444', marginBottom: 8 }}>
                    Numéro {payMethod === 'mtn' ? 'MTN MoMo' : 'Moov Flooz'}
                  </label>
                  <input placeholder="+229 XX XX XX XX" style={{ width: '100%', border: '2px solid #E0D8CC', borderRadius: 12, padding: '12px 14px', fontSize: '0.95rem', outline: 'none', fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }} />
                  <p style={{ fontSize: '0.75rem', color: '#999', marginTop: 8 }}>
                    💡 Vous recevrez une demande de confirmation sur ce numéro
                  </p>
                </div>
              )}

              {/* Bouton payer */}
              <button onClick={handlePay} disabled={loading} style={{ width: '100%', background: loading ? '#999' : 'linear-gradient(135deg, #C62828, #B71C1C)', color: '#fff', border: 'none', padding: '18px', borderRadius: 14, fontWeight: 900, fontSize: '1.05rem', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: "'DM Sans', sans-serif", boxShadow: loading ? 'none' : '0 6px 20px rgba(198,40,40,0.35)', transition: 'all 0.3s', letterSpacing: 0.3 }}>
                {loading ? '⏳ Traitement en cours...' : `🔒 Confirmer et payer ${fmt(totalFinal)}`}
              </button>

              <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#999', marginTop: 12 }}>
                🔒 Paiement 100% sécurisé · Vos données sont protégées
              </p>
            </div>
          )}
        </div>

        {/* RIGHT — Récapitulatif */}
        <div style={{ background: '#fff', borderRadius: 24, padding: '28px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #E8E0D0', position: 'sticky', top: 90 }}>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '1.1rem', marginBottom: 20, color: '#1B1B1B' }}>
            Récapitulatif ({totalItems} article{totalItems > 1 ? 's' : ''})
          </h3>

          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20, maxHeight: 280, overflowY: 'auto' }}>
            {items.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: 10, overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
                  <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span style={{ position: 'absolute', top: -4, right: -4, background: '#1B5E20', color: '#fff', fontSize: '0.6rem', width: 18, height: 18, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{item.qty}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1B1B1B', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                  <div style={{ fontSize: '0.72rem', color: '#999' }}>{item.color} · {item.size}</div>
                </div>
                <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '0.88rem', color: '#1B5E20', flexShrink: 0 }}>{fmt(item.price * item.qty)}</div>
              </div>
            ))}
          </div>

          {/* Totaux */}
          <div style={{ borderTop: '1px solid #F0EBE0', paddingTop: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#666', marginBottom: 8 }}>
              <span>Sous-total</span><span>{fmt(totalPrice)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#666', marginBottom: 12 }}>
              <span>Livraison ({selectedZone?.label})</span>
              <span style={{ color: '#1B5E20', fontWeight: 700 }}>
                {livraisonZone === 0 ? '🎉 Gratuite' : fmt(livraisonZone)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.15rem', color: '#1B1B1B', paddingTop: 12, borderTop: '2px solid #F0EBE0' }}>
              <span>Total</span>
              <span style={{ color: '#1B5E20' }}>{fmt(totalFinal)}</span>
            </div>
          </div>

          {/* Garanties */}
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              '🔒 Paiement 100% sécurisé',
              '📦 Livraison suivie',
              '↩️ Retour sous 7 jours',
            ].map(g => (
              <div key={g} style={{ fontSize: '0.78rem', color: '#666', display: 'flex', alignItems: 'center', gap: 6 }}>{g}</div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
