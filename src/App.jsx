import { useState } from "react";

const initialOrders = [
  {
    id: "#1024",
    customer: "Carla Souza",
    item: "Bolo de cenoura",
    status: "Em preparo",
    delivery: "Hoje, 14:00",
  },
  {
    id: "#1025",
    customer: "Marcos Lima",
    item: "Caixa de brigadeiros",
    status: "A confirmar",
    delivery: "Hoje, 16:30",
  },
  {
    id: "#1026",
    customer: "Paula Nunes",
    item: "Torta de frango",
    status: "Pronto para entrega",
    delivery: "Amanhã, 09:30",
  },
];

const agenda = [
  "09:00 · Confirmar pedido da Carla",
  "11:00 · Separar entrega do Marcos",
  "14:30 · Enviar resumo do dia",
];

const currentUser = {
  name: "Camilla Valeixo",
  email: "camilla.valeixo@gmail.com",
  role: "Admin inicial",
};

export default function App() {
  const [orders, setOrders] = useState(initialOrders);
  const [form, setForm] = useState({
    customer: "",
    item: "",
    delivery: "",
  });

  const summary = [
    { value: "12", label: "clientes cadastrados" },
    {
      value: String(orders.filter((order) => order.status !== "Entregue").length),
      label: "pedidos abertos",
    },
    {
      value: String(orders.filter((order) => order.delivery.startsWith("Hoje")).length),
      label: "entregas hoje",
    },
  ];

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.customer.trim() || !form.item.trim() || !form.delivery.trim()) {
      return;
    }

    const nextOrder = {
      id: `#${1024 + orders.length + 1}`,
      customer: form.customer.trim(),
      item: form.item.trim(),
      delivery: form.delivery.trim(),
      status: "A confirmar",
    };

    setOrders((current) => [nextOrder, ...current]);
    setForm({
      customer: "",
      item: "",
      delivery: "",
    });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="brand-label">Filomena</p>
          <h1>Painel inicial</h1>
        </div>

        <nav className="menu">
          <button className="menu-item active">Resumo</button>
          <button className="menu-item">Pedidos</button>
          <button className="menu-item">Clientes</button>
          <button className="menu-item">Agenda</button>
        </nav>

        <div className="sidebar-note">
          <strong>Versão 1</strong>
          <p>Começo simples para garantir base estável antes de expandir.</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="section-label">Hoje</p>
            <h2>Operação do dia</h2>
          </div>
          <div className="topbar-actions">
            <div className="user-chip">
              <span className="user-chip-label">{currentUser.role}</span>
              <strong>{currentUser.name}</strong>
              <span>{currentUser.email}</span>
            </div>
            <button className="primary-button" type="button">
              Novo pedido
            </button>
          </div>
        </header>

        <section className="summary-grid">
          {summary.map((item) => (
            <article key={item.label} className="card metric-card">
              <span className="metric-value">{item.value}</span>
              <span className="metric-label">{item.label}</span>
            </article>
          ))}
        </section>

        <section className="content-grid">
          <article className="card">
            <p className="section-label">Pedidos</p>
            <h3>Pedidos em andamento</h3>

            <div className="order-list">
              {orders.map((order) => (
                <div key={order.id} className="order-row">
                  <div>
                    <strong>
                      {order.id} · {order.customer}
                    </strong>
                    <p>{order.item}</p>
                    <span className="delivery-text">{order.delivery}</span>
                  </div>
                  <span className="status">{order.status}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="card">
            <p className="section-label">Novo pedido</p>
            <h3>Cadastrar rapidamente</h3>

            <form className="order-form" onSubmit={handleSubmit}>
              <label className="field">
                <span>Cliente</span>
                <input
                  name="customer"
                  value={form.customer}
                  onChange={handleChange}
                  placeholder="Nome do cliente"
                />
              </label>

              <label className="field">
                <span>Pedido</span>
                <input
                  name="item"
                  value={form.item}
                  onChange={handleChange}
                  placeholder="Ex.: bolo de cenoura"
                />
              </label>

              <label className="field">
                <span>Entrega</span>
                <input
                  name="delivery"
                  value={form.delivery}
                  onChange={handleChange}
                  placeholder="Ex.: Hoje, 17:00"
                />
              </label>

              <button className="primary-button form-button" type="submit">
                Salvar pedido
              </button>
            </form>
          </article>
        </section>

        <section className="content-grid bottom-grid">
          <article className="card">
            <p className="section-label">Agenda</p>
            <h3>Próximas ações</h3>

            <ul className="agenda-list">
              {agenda.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <section className="card next-steps">
            <p className="section-label">Próxima evolução</p>
            <h3>O que essa base já suporta bem</h3>
            <ul className="simple-list">
              <li>Separar resumo, pedidos, clientes e agenda sem misturar responsabilidades</li>
              <li>Crescer para dados reais sem reescrever a estrutura da tela</li>
              <li>Trocar dados mockados por API ou banco quando a regra estiver definida</li>
            </ul>
          </section>
        </section>
      </main>
    </div>
  );
}
