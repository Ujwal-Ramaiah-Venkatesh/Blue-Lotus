import { BookOpen, Briefcase, Home, Images, PhoneCall } from 'lucide-react';
import { NavSectionId } from './Navbar';

interface MobileBottomNavProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const MOBILE_TABS: { id: NavSectionId; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'services', label: 'Services', Icon: Briefcase },
  { id: 'gallery', label: 'Gallery', Icon: Images },
  { id: 'brochures', label: 'Brochures', Icon: BookOpen },
  { id: 'contact', label: 'Contact', Icon: PhoneCall },
];

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-brand/15 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid h-[4.25rem] grid-cols-5 items-center">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`flex h-full flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-wide transition-colors ${
                isActive ? 'text-accent-dark' : 'text-muted hover:text-brand-deep'
              }`}
            >
              <span
                className={`flex h-7 w-11 items-center justify-center rounded-lg transition-colors ${
                  isActive ? 'bg-accent/15 text-accent-dark' : 'text-current'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
