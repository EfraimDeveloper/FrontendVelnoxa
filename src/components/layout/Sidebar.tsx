function Sidebar() {

  return (
    <aside className="bg-dark text-white min-vh-100 p-3">

      <div className="mb-4">
        <h3 className="fw-bold">Velnoxa</h3>
        <small className="text-secondary">CRM Platform</small>
      </div>

      <nav>
        <ul className="nav flex-column gap-2">

          <li className="nav-item">
            <a href="#" className="nav-link text-white">
              Dashboard
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link text-white">
              Empresas
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link text-white">
              Clientes
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link text-white">
              Documentos
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link text-white">
              Utilizadores
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link text-white">
              Definições
            </a>
          </li>

        </ul>
      </nav>

    </aside>
  );
}

export default Sidebar;
