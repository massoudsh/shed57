import { HomePage } from '@/components/HomePage'
import { getHomeCopy } from '@/lib/i18n'

export default function Page() {
  return <HomePage copy={getHomeCopy('fa')} dir="rtl" />
}
