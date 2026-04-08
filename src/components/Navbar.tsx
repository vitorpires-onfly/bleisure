import { Home, Briefcase, Receipt, CheckSquare, BarChart3, Settings } from "lucide-react";

const navItems = [
  { label: "Início", icon: Home },
  { label: "Viagens", icon: Briefcase, hasDropdown: true },
  { label: "Despesas", icon: Receipt, hasDropdown: true },
  { label: "Aprovações", icon: CheckSquare },
  { label: "Gestão", icon: BarChart3, hasDropdown: true },
  { label: "Configurações", icon: Settings, hasDropdown: true },
];

const Navbar = () => {
  return (
    <header className="bg-card border-b border-border px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-primary">onfly</span>
        <span className="text-xs text-muted-foreground">Viagens Internas</span>
      </div>
      <nav className="flex items-center gap-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon size={16} />
              {item.label}
              {item.hasDropdown && (
                <svg width="12" height="12" viewBox="0 0 12 12" className="ml-0.5">
                  <path d="M3 5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};

export default Navbar;
