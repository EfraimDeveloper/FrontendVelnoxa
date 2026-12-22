import Sidebar from './Sidebar';
import Topbar from './Topbar';

interface MainLayoutProps {
  children: React.ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="d-flex min-vh-100 bg-light">

      <Sidebar />

      <div className="flex-grow-1">
        <Topbar />

        <main className="p-4">
          {children}
        </main>
      </div>

    </div>
  );
}

export default MainLayout;
