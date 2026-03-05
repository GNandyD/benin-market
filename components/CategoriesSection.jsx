import Link from 'next/link';

const categories = [
  { id: 'meubles',    label: 'Meubles',    count: 142, img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=75', color: '#1B5E20', tag: 'Artisanat local' },
  { id: 'vetements',  label: 'Vêtements',  count: 318, img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=75', color: '#C62828', tag: 'Wax & Moderne' },
  { id: 'chaussures', label: 'Chaussures', count: 205, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=75', color: '#1B5E20', tag: 'Sport & Casual' },
  { id: 'montres',    label: 'Montres',    count: 89,  img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=75', color: '#C62828', tag: 'Luxe & Sport' },
  { id: 'deco',       label: 'Décoration', count: 67,  img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=75', color: '#1B5E20', tag: 'Maison & Jardin' },
];

export default function CategoriesSection({ theme }) {
  return (
    <section style={{ padding: '56px 32px 0', maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
        <div>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#F9A825', letterSpacing: 2.5, textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif", marginBottom: 8 }}>
            EXPLORER PAR CATÉGORIE
          </p>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 900, fontSize: '2rem', color: theme.text, lineHeight: 1.1 }}>
            Trouvez ce que <span style={{ color: '#1B5E20' }}>vous cherchez</span>
          </h2>
        </div>
        <Link href="/categories" style={{ color: '#C62828', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', fontFamily: "'DM Sans', sans-serif", border: '2px solid #C62828', padding: '9px 20px', borderRadius: 50 }}>
          Toutes les catégories →
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        {categories.map(cat => (
          <Link key={cat.id} href={`/categorie/${cat.id}`} style={{ textDecoration: 'none', display: 'block', borderRadius: 22, overflow: 'hidden', boxShadow: theme.dark ? '0 4px 24px rgba(0,0,0,0.4)' : '0 4px 24px rgba(0,0,0,0.10)', transition: 'all 0.35s', background: theme.card }}>
            <div style={{ height: 180, overflow: 'hidden', position: 'relative' }}>
              <img src={cat.img} alt={cat.label} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)' }} />
              <div style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(255,255,255,0.92)', padding: '3px 10px', borderRadius: 50, fontSize: '0.68rem', fontWeight: 700, color: '#1B1B1B', fontFamily: "'DM Sans', sans-serif" }}>
                {cat.count} articles
              </div>
              <div style={{ position: 'absolute', bottom: 14, left: 14 }}>
                <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '1.05rem', color: '#fff', marginBottom: 2 }}>{cat.label}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.78)', fontFamily: "'DM Sans', sans-serif" }}>{cat.tag}</div>
              </div>
            </div>
            <div style={{ background: cat.color, padding: '11px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.82rem', fontFamily: "'DM Sans', sans-serif" }}>Voir la sélection</span>
              <span style={{ color: '#F9A825', fontSize: '1rem', fontWeight: 700 }}>→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
