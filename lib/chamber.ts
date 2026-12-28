// Client-safe constants for the Cube Chamber's 40 Hz field.
// No Node imports: the interactive component and the server page share these.

/** The room's carrier frequency. It is a story device, not a medical protocol. */
export const CHAMBER_HZ = 40

/** Brainwave bands as the room labels them on its slider. */
export const CHAMBER_BANDS = [
  { key: 'delta', label: 'دلتا', range: '۰٫۵ تا ۴', min: 0.5, max: 4 },
  { key: 'theta', label: 'تتا', range: '۴ تا ۸', min: 4, max: 8 },
  { key: 'alpha', label: 'آلفا', range: '۸ تا ۱۲', min: 8, max: 12 },
  { key: 'beta', label: 'بتا', range: '۱۲ تا ۳۰', min: 12, max: 30 },
  { key: 'gamma', label: 'گاما', range: '۳۰ تا ۱۰۰', min: 30, max: 100 }
] as const

export type ChamberBand = (typeof CHAMBER_BANDS)[number]

/** The four rules the room enforces while the visitor sits in the green chair. */
export const CHAMBER_LAWS = [
  {
    n: '۰۱',
    title: 'یک موضوع، تا آخر',
    text: 'وقتی در باز می‌شود، فقط یک چیز روی میز می‌ماند: همان موضوعی که با خودت آوردی. بقیه پشتِ درِ قرمز جا می‌مانند.'
  },
  {
    n: '۰۲',
    title: 'تک‌کاره، نه چندکاره',
    text: 'در این اتاق نمی‌شود دو فکر را هم‌زمان برداشت. هر بار که سراغ دومی می‌روی، اولی از دستت می‌رود؛ پس اتاق همان یکی را نگه می‌دارد.'
  },
  {
    n: '۰۳',
    title: 'بدن، بی‌کار',
    text: 'صندلیِ سبز جایی است که بدن دیگر کاری ندارد؛ نه اعلانی، نه بهانه‌ای برای بلند شدن. نشستن، تمامِ کارِ تو است.'
  },
  {
    n: '۰۴',
    title: 'بی‌مصرف‌بودن',
    text: 'اینجا چیزی «به کار» نمی‌آید و چیزی هم تحویل داده نمی‌شود. ماندن روی یک چیز، خودش تمامِ ماجراست.'
  }
] as const

export const CHAMBER_WARNING =
  '۴۰ هرتز این‌جا یک تصویر است، نه نسخهٔ پزشکی. اتاق مکعب ادعای تغییر امواج مغز یا درمان ندارد؛ این یک تمرینِ توجه است. اگر صرع، سابقهٔ تشنج، مشکل قلبی یا حساسیت شدید به صدا داری، پیش از هر تجربهٔ صوتی با پزشک مشورت کن و صدای بلندتر از این را امتحان نکن.'
