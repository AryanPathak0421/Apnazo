import type { LucideIcon } from 'lucide-react'
import { ShoppingBag, UtensilsCrossed, Wrench, PackageOpen, ShoppingBasket } from 'lucide-react'

export type ServiceKey = 'shop' | 'food' | 'services' | 'rent' | 'daily'

export interface Service {
  key: ServiceKey
  label: string
  title: string
  description: string
  image: string
  image2: string
  alt: string
  icon: LucideIcon
  accent: string
  bg: string
  chapter: string
}

export const services: Service[] = [
  { key: 'shop', label: 'Shop', title: 'Everything You Need, Delivered.', description: 'Explore groceries, fresh produce, daily essentials, electronics, fashion and more from local businesses.', image: 'shop', image2: 'shop-aisle', alt: 'Fresh vegetables and fruit arranged on grocery shelves', icon: ShoppingBag, accent: '#1f5cff', bg: '#0a1f52', chapter: 'Local commerce' },
  { key: 'food', label: 'Food', title: 'Your Favourite Food, Just a Tap Away.', description: 'Discover local restaurants, cafes, bakeries and delicious meals with convenient ordering.', image: 'food', image2: 'food-pizza', alt: 'Plated meals with fresh herbs on a dark table', icon: UtensilsCrossed, accent: '#ff7a00', bg: '#3a1608', chapter: 'Restaurants and cafes' },
  { key: 'services', label: 'Services', title: 'Trusted Experts for Everyday Needs.', description: 'Find electricians, plumbers, cleaners, repair professionals and other local service experts.', image: 'services', image2: 'services-clean', alt: 'An electrician in a yellow helmet working on a meter panel', icon: Wrench, accent: '#2f9bff', bg: '#082a4a', chapter: 'Home and professional services' },
  { key: 'rent', label: 'Rent', title: 'Access More. Own Less.', description: 'Find equipment, tools, cameras and other useful products available for flexible rentals.', image: 'rent', image2: 'rent-tools', alt: 'Camera bodies and lenses laid out on a dark surface', icon: PackageOpen, accent: '#ff7a00', bg: '#1b1b2e', chapter: 'Equipment and products' },
  { key: 'daily', label: 'Grocery & Daily', title: 'Fresh Groceries, Right at Your Door.', description: 'Stock up on fresh fruits, vegetables, dairy, kirana staples and everyday household basics from stores near you.', image: 'shop-aisle', image2: 'shop', alt: 'A supermarket aisle stocked with fresh groceries and everyday household products', icon: ShoppingBasket, accent: '#12b886', bg: '#0b3a35', chapter: 'Groceries & daily essentials' },
]

export const groceryCategories = [
  'Fresh Fruits & Vegetables',
  'Dairy, Bread & Eggs',
  'Atta, Rice & Pulses',
  'Cooking Oil & Spices',
  'Snacks & Beverages',
  'Home & Personal Care',
] as const

export const steps = [
  { n: '01', title: 'Explore', text: 'Browse groceries, local products, services, rentals and daily needs.' },
  { n: '02', title: 'Choose', text: 'Select what you need and explore available local businesses or providers.' },
  { n: '03', title: 'Connect', text: 'Place your order or booking and connect with the relevant provider.' },
  { n: '04', title: 'Enjoy', text: 'Track your order or booking and enjoy a convenient experience.' },
]

export const benefits = [
  'Multiple everyday services in one place.',
  'Convenient discovery of local businesses.',
  'Easy access to products and professionals.',
  'A connected local service ecosystem.',
  'Simplified digital experiences.',
]

export const partnerCards = [
  { title: 'Local Businesses', text: 'Showcase your products and reach customers looking for everyday essentials.', icon: 'store' },
  { title: 'Service Professionals', text: 'Connect with customers who need trusted professional services.', icon: 'wrench' },
  { title: 'Delivery Partners', text: 'Explore opportunities to participate in the local service ecosystem.', icon: 'route' },
] as const

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Explore Services', id: 'services' },
  { label: 'How It Works', id: 'how' },
  { label: 'Partners', id: 'partners' },
  { label: 'Contact', id: 'contact' },
]
