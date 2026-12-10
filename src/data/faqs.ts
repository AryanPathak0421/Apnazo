import { siteConfig } from '../config/site'

/** Configurable FAQ content. Edit answers here; nothing below states policies that are not confirmed. */
export const faqs = [
  { q: 'What is Apnazo?', a: 'Apnazo is a hyperlocal super app that brings everyday needs into one connected ecosystem, linking customers with local businesses, service providers and partners.' },
  { q: 'What services are available on Apnazo?', a: 'Apnazo is built around five areas: Shop, Food, Services, Rent and Grocery & Daily Needs. Availability of each service can differ, and categories are introduced as the platform grows.' },
  { q: 'How can I order groceries and products?', a: 'You will be able to browse neighbourhood grocery stores and local businesses across Grocery & Daily, Shop and Food, choose what you need and place an order through the app. Order options depend on each business.' },
  { q: 'How can I book home services?', a: 'Open the Services category, explore local professionals such as electricians, plumbers and cleaners, and send a booking request to the provider you select. Booking options depend on the provider.' },
  { q: 'Can I rent products through Apnazo?', a: 'Yes, rentals are one of the core areas. You can look for equipment, tools, cameras and other useful products offered for flexible rental by local partners.' },
  { q: 'How can local businesses join Apnazo?', a: 'Local businesses can register their interest through the partner page. Use the Become a Partner button on this site to continue to the official partner page.' },
  { q: 'How can service professionals register?', a: 'Service professionals can start from the same partner page. Choose the option that matches your work and follow the registration steps shown there.' },
  { q: 'Is Apnazo available in my city?', a: `Apnazo is currently focused on ${siteConfig.launchCity}. Use Get Started to register your interest and hear about new cities and the launch of the app. Availability is configurable and will be updated here.` },
]
