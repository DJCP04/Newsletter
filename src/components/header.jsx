export default function Header() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("¡Gracias por suscribirte!");
  };

  return (
    <header>
      <h1>Newsletter</h1>
      <p className="subtitle">Tips · Trucos · Recursos exclusivos</p>
      <p className="description">
        Cada semana te envío lo mejor del desarrollo frontend: trucos avanzados
        de CSS/JS, herramientas secretas, plantillas gratuitas y todo lo que
        estoy usando en proyectos reales.
      </p>

      <div className="newsletter-form">
        <h2>¡Suscríbete gratis!</h2>

        <p style={{ margin: "20px 0", fontSize: "1.3rem", color: "#b8e6ff" }}>
          0 spam · Desuscribir cuando quieras · Solo valor puro
        </p>

        <form
          id="subscribeForm"
          onSubmit={handleSubmit}
          className="input-group"
        >
          <input
            type="email"
            name="email"
            placeholder="tuemail@dominio.com"
            required
          />
          <button type="submit">Suscribirme 🚀</button>
        </form>

        <p style={{ marginTop: "30px", fontSize: "0.9rem", color: "#888" }}>
          Más de 500 desarrolladores ya están dentro 🔥
        </p>
      </div>
    </header>
  );
}
