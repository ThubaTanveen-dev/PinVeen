import React from 'react';
import { Home, Compass, PlusSquare, Bell, MessageCircle, User } from 'lucide-react';

export default function MobileNav({ route, navigate }) {
  const items = [
    { name: 'home', icon: Home, label: 'Home' },
    { name: 'explore', icon: Compass, label: 'Explore' },
    { name: 'create', icon: PlusSquare, label: 'Create' },
    { name: 'updates', icon: Bell, label: 'Updates' },
    { name: 'messages', icon: MessageCircle, label: 'Messages' },
    { name: 'profile', icon: User, label: 'Profile' }
  ];
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {items.map(it => {
        const Icon = it.icon;
        return <button key={it.name} className={route.name === it.name ? 'active' : ''} onClick={() => navigate({ name: it.name })} aria-label={it.label}>
          <Icon size={23} strokeWidth={route.name === it.name ? 2.6 : 2} />
        </button>;
      })}
    </nav>
  );
}
