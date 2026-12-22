
function Topbar() {
  return (
    <header className="bg-white border-bottom px-4 py-3">
      <div className="d-flex justify-content-between align-items-center">

        <div>
          <h5 className="mb-0 fw-semibold">Dashboard</h5>
          <small className="text-muted">
            Bem-vindo à Velnoxa
          </small>
        </div>

   
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light">
            <i className="bi bi-bell"></i>
          </button>

          <div className="d-flex align-items-center gap-2">
            <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                 style={{ width: 38, height: 38 }}>
              EM
            </div>

            <div>
              <div className="fw-semibold">Administrador</div>
              <small className="text-muted">Admin</small>
            </div>
            
          </div>
        </div>

      </div>
    </header>
  );
}

export default Topbar;
