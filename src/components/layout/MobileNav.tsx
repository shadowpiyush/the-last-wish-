'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, BookOpen, FileText, Library, User } from 'lucide-react'

const tabs = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/syllabus', label: 'Syllabus', icon: BookOpen },
  { href: '/notes', label: 'Notes', icon: FileText },
  { href: '/library', label: 'Library', icon: Library },
  { href: '/profile', label: 'Profile', icon: User },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <nav data-liquid-glass="thick" className="mobile-bottom-nav" aria-label="Mobile Navigation">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = pathname === tab.href || pathname?.startsWith(tab.href + '/')
        return (
          <Link data-liquid-glass="thin"
            key={tab.href}
            href={tab.href}
            className={`mobile-tab ${isActive ? 'active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="mobile-tab-icon"><Icon size={21} strokeWidth={isActive ? 2.4 : 1.9} /></span>
            <span style={{ fontSize: '0.6875rem', fontWeight: isActive ? 600 : 500 }}>
              {tab.label}
            </span>
          </Link>
        )
      })}

    </nav>
  )
}
