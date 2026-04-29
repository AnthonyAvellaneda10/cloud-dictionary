import { Outlet } from 'react-router';
import { Navbar } from './components/Navbar';

export default function Root() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <Outlet />
      <footer className="border-t border-border py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Cloud Dictionary. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Covering AWS · GCP · Azure
          </p>
        </div>
      </footer>
    </div>
  );
}
