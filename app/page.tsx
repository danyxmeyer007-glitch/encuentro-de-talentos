
const products = [
  {
    name: "Carteras elegantes",
    category: "CARTERAS",
    price: "Desde $25.00",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",
  },
  {
    name: "Bolsos exclusivos",
    category: "BOLSOS",
    price: "Desde $35.00",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900",
  },
  {
    name: "Lentes de sol",
    category: "LENTES",
    price: "Desde $18.00",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
  },
  {
    name: "Accesorios especiales",
    category: "ACCESORIOS",
    price: "Desde $12.00",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900",
  },
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        ENVÍOS A TODO EL SALVADOR · GRATIS EN COMPRAS MAYORES A $100
      </div>

      <header className="store-header">
        <a href="/" className="brand">
          <span>D&M</span>
          <small>ACCESSORIES</small>
        </a>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#coleccion">Colección</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a href="#coleccion" className="cart-link">
          EXPLORAR
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <p className="eyebrow">ESTILO QUE TE DEFINE</p>
          <h1>
            La elegancia
            <br />
            está en los
            <br />
            <span>detalles.</span>
          </h1>
          <p className="hero-description">
            Descubre accesorios que expresan tu personalidad.
            Encuentra ese detalle especial que transforma tu estilo.
          </p>
          <a href="#coleccion" className="gold-button">
            DESCUBRIR COLECCIÓN
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1614179689702-355944cd0918?w=1400"
            alt="Colección elegante de accesorios"
          />
          <div className="image-label">
            <span>NEW COLLECTION</span>
            <strong>D&M ACCESSORIES</strong>
          </div>
        </div>
      </section>

      <section className="benefits">
        <div>
          <span>✧</span>
          <p>Estilo y elegancia</p>
        </div>
        <div>
          <span>◇</span>
          <p>Envíos a todo El Salvador</p>
        </div>
        <div>
          <span>✦</span>
          <p>Compra con confianza</p>
        </div>
      </section>

      <section className="collection" id="coleccion">
        <div className="section-heading">
          <p className="eyebrow">SELECCIÓN ESPECIAL</p>
          <h2>Descubre nuestra colección</h2>
          <p>Accesorios seleccionados para cada ocasión.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <p className="product-category">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="product-price">{product.price}</p>
              <a href="#contacto">CONSULTAR PRODUCTO →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="brand-story" id="nosotros">
        <p className="eyebrow">D&M ACCESSORIES</p>
        <h2>Tu estilo. Tu esencia. Tu momento.</h2>
        <p>
          Creemos que los pequeños detalles hacen una gran diferencia.
          Por eso queremos acompañarte con accesorios que reflejen
          quién eres.
        </p>
      </section>

      <section className="contact-section" id="contacto">
        <p className="eyebrow">ESTAMOS PARA TI</p>
        <h2>Encuentra tu próximo favorito.</h2>
        <p>Contáctanos para conocer nuestros productos y disponibilidad.</p>
        <a
          href="https://wa.me/"
          target="_blank"
          rel="noreferrer"
          className="gold-button"
        >
          CONTÁCTANOS
        </a>
      </section>

      <footer className="store-footer">
        <a href="/" className="brand">
          <span>D&M</span>
          <small>ACCESSORIES</small>
        </a>
        <p>© {new Date().getFullYear()} D&M Accessories. Todos los derechos reservados.</p>
        <p>El Salvador</p>
      </footer>
    </main>
  );
}
