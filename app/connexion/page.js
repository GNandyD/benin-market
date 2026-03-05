'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function ConnexionPage() {
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    nom: '', prenom: '', email: '', telephone: '',
    password: '', confirm: '',
  });

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit() {
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1800);
  }

  const Input = ({ name, label, type = 'text', placeholder }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#444', marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
        {label}
      </label>
      <input
        name={name}
        type={type}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        style={{ width: '100%', border: '2px solid #E0D8CC', borderRadius: 12, padding: '13px 16px', fontSize: '0.92rem', outline: 'none', fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box', transition: 'border 0.2s', background: '#FAFAF8' }}
      />
    </div>
  );

  if (done) {
    return (
      <main style={{ background: '#F5F0E8', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ background: '#fff', borderRadius: 28, padding: '56px 48px', maxWidth: 480, width: '100%', textAlign: 'center', boxShadow: '0 8px 40px rgba(0,0,0,0.10)' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: 20 }}>✅</div>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.6rem', color: '#1B1B1B', marginBottom: 12 }}>
            {mode === 'login' ? 'Connexion réussie !' : 'Compte créé !'}
          </h2>
          <p style={{ color: '#666', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: 28 }}>
            {mode === 'login'
              ? `Bienvenue ! Vous êtes maintenant connecté.`
              : `Bienvenue ${form.prenom} ! Votre compte a été créé avec succès.`
            }
          </p>
          <Link href="/" style={{ display: 'block', background: '#1B5E20', color: '#fff', textDecoration: 'none', padding: '15px', borderRadius: 14, fontWeight: 800, fontSize: '0.95rem' }}>
            Aller à l'accueil →
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ background: '#F5F0E8', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #E8E0D0', padding: '0 32px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          <Link href="/" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.4rem', textDecoration: 'none' }}>
            <span style={{ color: '#1B5E20' }}>BÉNIN</span><span style={{ color: '#C62828' }}>MARKET</span>
          </Link>
          <Link href="/" style={{ fontSize: '0.85rem', color: '#999', textDecoration: 'none' }}>
            ← Retour à l'accueil
          </Link>
        </div>
      </header>

      <div style={{ maxWidth: 520, margin: '48px auto', padding: '0 24px' }}>

        {/* Tab switcher */}
        <div style={{ display: 'flex', background: '#fff', borderRadius: 18, padding: 6, marginBottom: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.07)', border: '1px solid #E8E0D0' }}>
          {[
            { id: 'login',    label: '🔑 Connexion'  },
            { id: 'register', label: '👤 Inscription' },
          ].map(tab => (
            <button key={tab.id} onClick={() => setMode(tab.id)} style={{ flex: 1, padding: '12px 8px', borderRadius: 12, border: 'none', background: mode === tab.id ? '#1B5E20' : 'none', color: mode === tab.id ? '#fff' : '#888', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.25s', boxShadow: mode === tab.id ? '0 4px 12px rgba(27,94,32,0.3)' : 'none' }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Card */}
        <div style={{ background: '#fff', borderRadius: 24, padding: '36px', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid #E8E0D0' }}>

          {/* ===== CONNEXION ===== */}
          {mode === 'login' && (
            <>
              <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.5rem', color: '#1B1B1B', marginBottom: 6 }}>
                Bon retour ! 👋
              </h1>
              <p style={{ color: '#999', fontSize: '0.88rem', marginBottom: 28 }}>
                Connectez-vous pour accéder à vos commandes
              </p>
              <Input name="email"    label="Email ou téléphone" placeholder="votre@email.com" />
              <Input name="password" label="Mot de passe" type="password" placeholder="••••••••" />
              <div style={{ textAlign: 'right', marginBottom: 24, marginTop: -8 }}>
                <a href="#" style={{ fontSize: '0.78rem', color: '#C62828', textDecoration: 'none', fontWeight: 600 }}>
                  Mot de passe oublié ?
                </a>
              </div>
              <button onClick={handleSubmit} disabled={loading} style={{ width: '100%', background: loading ? '#999' : '#1B5E20', color: '#fff', border: 'none', padding: '15px', borderRadius: 14, fontWeight: 900, fontSize: '1rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 6px 20px rgba(27,94,32,0.3)', transition: 'all 0.3s', marginBottom: 20 }}>
                {loading ? '⏳ Connexion...' : 'Se connecter →'}
              </button>
              <div style={{ textAlign: 'center', fontSize: '0.85rem', color: '#999' }}>
                Pas encore de compte ?{' '}
                <button onClick={() => setMode('register')} style={{ background: 'none', border: 'none', color: '#1B5E20', fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem' }}>
                  S'inscrire gratuitement
                </button>
              </div>
            </>
          )}

          {/* ===== INSCRIPTION ===== */}
          {mode === 'register' && (
            <>
              <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '1.5rem', color: '#1B1B1B', marginBottom: 6 }}>
                Créer un compte 🎉
              </h1>
              <p style={{ color: '#999', fontSize: '0.88rem', marginBottom: 28 }}>
                Inscription gratuite — commandez en quelques minutes
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Input name="nom"    label="Nom"    placeholder="Votre nom"    />
                <Input name="prenom" label="Prénom" placeholder="Votre prénom" />
              </div>
              <Input name="email"     label="Email"       placeholder="votre@email.com"  />
              <Input name="telephone" label="Téléphone"   placeholder="+229 XX XX XX XX" />
              <Input name="password"  label="Mot de passe" type="password" placeholder="Min. 8 caractères" />
              <Input name="confirm"   label="Confirmer le mot de passe" type="password" placeholder="••••••••" />

              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 24, padding: '12px 14px', background: '#F5F0E8', borderRadius: 10 }}>
                <input type="checkbox" style={{ marginTop: 2, accentColor: '#1B5E20', cursor: 'pointer' }} />
                <span style={{ fontSize: '0.78rem', color: '#666', lineHeight: 1.5 }}>
                  J'accepte les{' '}
                  <a href="#" style={{ color: '#1B5E20', fontWeight: 700 }}>conditions d'utilisation</a>
                  {' '}et la{' '}
                  <a href="#" style={{ color: '#1B5E20', fontWeight: 700 }}>politique de confidentialité</a>.
                </span>
              </div>

              <button onClick={handleSubmit} disabled={loading} style={{ width: '100%', background: loading ? '#999' : '#1B5E20', color: '#fff', border: 'none', padding: '15px', borderRadius: 14, fontWeight: 900, fontSize: '1rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", boxShadow: '0 6px 20px rgba(27,94,32,0.3)', transition: 'all 0.3s', marginBottom: 20 }}>
                {loading ? '⏳ Création du compte...' : 'Créer mon compte →'}
              </button>
              <div style={{ textAlign: 'center', fontSize: '0.85rem', color: '#999' }}>
                Déjà un compte ?{' '}
                <button onClick={() => setMode('login')} style={{ background: 'none', border: 'none', color: '#1B5E20', fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem' }}>
                  Se connecter
                </button>
              </div>
            </>
          )}
        </div>

        {/* Social login */}
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <div style={{ fontSize: '0.78rem', color: '#999', marginBottom: 14, position: 'relative' }}>
            <span style={{ background: '#F5F0E8', padding: '0 12px', position: 'relative', zIndex: 1 }}>ou continuer avec</span>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: '#E0D8CC', zIndex: 0 }} />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {[
              { label: '📘 Facebook', bg: '#1877F2', color: '#fff' },
              { label: '🔴 Google',   bg: '#fff',    color: '#333', border: '1.5px solid #E0D8CC' },
            ].map(s => (
              <button key={s.label} style={{ flex: 1, background: s.bg, color: s.color, border: s.border || 'none', padding: '12px', borderRadius: 12, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
