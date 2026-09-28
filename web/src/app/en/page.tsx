import type { Metadata } from 'next'

import { HomePage } from '@/components/HomePage'
import { getHomeCopy } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Shed 57',
  description: 'Shed 57; Notes on mind, consciousness, inner journeys and lived experiences.',
  alternates: { languages: { fa: '/', en: '/en' } },
}

export default function EnglishHomePage() {
  return <HomePage copy={getHomeCopy('en')} dir="ltr" localePrefix="/en" />
}
