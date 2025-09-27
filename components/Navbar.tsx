"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DropdownItem {
  label: string
  href: string
  description?: string
}

interface NavItem {
  label: string
  href?: string
  dropdown?: DropdownItem[]
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Products',
    dropdown: [
      { label: 'AI Analytics', href: '/products/analytics', description: 'Advanced analytics powered by AI' },
      { label: 'Machine Learning Tools', href: '/products/ml-tools', description: 'Comprehensive ML toolkit' },
      { label: 'Data Intelligence', href: '/products/data-intelligence', description: 'Smart data insights' },
    ]
  },
  {
    label: 'Solutions',
    dropdown: [
      { label: 'For Startups', href: '/solutions/startups', description: 'Scalable solutions for startups' },
      { label: 'For Enterprise', href: '/solutions/enterprise', description: 'Enterprise-grade solutions' },
      { label: 'For Developers', href: '/solutions/developers', description: 'Developer-friendly tools' },
    ]
  },
  { label: 'Pricing', href: '/pricing' },
  {
    label: 'Resources',
    dropdown: [
      { label: 'Documentation', href: '/docs', description: 'Comprehensive guides and API docs' },
      { label: 'Blog', href: '/blog', description: 'Latest insights and updates' },
      { label: 'Case Studies', href: '/case-studies', description: 'Success stories from our clients' },
    ]
  },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMouseEnter = (itemLabel: string) => {
    if (timeoutId) {
      clearTimeout(timeoutId)
      setTimeoutId(null)
    }
    const newTimeoutId = setTimeout(() => {
      setHoveredItem(itemLabel)
    }, 200)
    setTimeoutId(newTimeoutId)
  }

  const handleMouseLeave = () => {
    if (timeoutId) {
      clearTimeout(timeoutId)
      setTimeoutId(null)
    }
    const newTimeoutId = setTimeout(() => {
      setHoveredItem(null)
    }, 150)
    setTimeoutId(newTimeoutId)
  }

  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const hasActiveDropdownItem = (dropdown: DropdownItem[]) => {
    return dropdown.some(item => isActiveLink(item.href))
  }

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      isScrolled 
        ? "glass-morphism shadow-2xl" 
        : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 z-50">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-white">Spotter.ai</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "font-medium transition-colors duration-200 hover:text-primary-400",
                      isActiveLink(item.href)
                        ? "text-primary-400"
                        : "text-gray-300"
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    className={cn(
                      "font-medium transition-colors duration-200 flex items-center space-x-1 hover:text-primary-400",
                      item.dropdown && hasActiveDropdownItem(item.dropdown)
                        ? "text-primary-400"
                        : "text-gray-300"
                    )}
                    aria-expanded={hoveredItem === item.label}
                    aria-haspopup="true"
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      hoveredItem === item.label ? "rotate-180" : ""
                    )} />
                  </button>
                )}

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.dropdown && hoveredItem === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-0 mt-2 w-80 glass-morphism rounded-xl shadow-2xl overflow-hidden border border-white/10"
                    >
                      <div className="py-4">
                        {item.dropdown.map((dropdownItem, index) => (
                          <motion.div
                            key={dropdownItem.href}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05, duration: 0.2 }}
                          >
                            <Link
                              href={dropdownItem.href}
                              className={cn(
                                "block px-6 py-3 hover:bg-white/5 transition-colors duration-200 border-l-2 border-transparent hover:border-primary-400",
                                isActiveLink(dropdownItem.href)
                                  ? "bg-primary-500/10 border-l-2 border-primary-400"
                                  : ""
                              )}
                            >
                              <div className="text-white font-medium">
                                {dropdownItem.label}
                              </div>
                              {dropdownItem.description && (
                                <div className="text-gray-400 text-sm mt-1">
                                  {dropdownItem.description}
                                </div>
                              )}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/pricing"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary-500 to-purple-600 text-white font-medium hover:from-primary-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-primary-500/25"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden glass-morphism rounded-lg mt-2 mb-4 overflow-hidden"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item, itemIndex) => (
                  <motion.div 
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: itemIndex * 0.1, duration: 0.2 }}
                  >
                    {item.href ? (
                      <Link
                        href={item.href}
                        className={cn(
                          "block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors mx-2",
                          isActiveLink(item.href) ? "text-primary-400 bg-primary-500/10" : ""
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <>
                        <div className="px-4 py-3 text-gray-300 font-medium mx-2">{item.label}</div>
                        {item.dropdown?.map((dropdownItem, dropdownIndex) => (
                          <motion.div
                            key={dropdownItem.href}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: (itemIndex * 0.1) + (dropdownIndex * 0.05), duration: 0.2 }}
                          >
                            <Link
                              href={dropdownItem.href}
                              className={cn(
                                "block px-8 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors mx-2",
                                isActiveLink(dropdownItem.href) ? "text-primary-400 bg-primary-500/10" : ""
                              )}
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {dropdownItem.label}
                            </Link>
                          </motion.div>
                        ))}
                      </>
                    )}
                  </motion.div>
                ))}
                <motion.div 
                  className="px-4 pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navItems.length * 0.1, duration: 0.2 }}
                >
                  <Link
                    href="/pricing"
                    className="block w-full text-center px-4 py-3 rounded-lg bg-gradient-to-r from-primary-500 to-purple-600 text-white font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
