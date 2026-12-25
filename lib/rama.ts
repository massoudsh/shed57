// Shared metadata for the Ramaland section: chapter titles/kickers and the two
// produced photo plates. `/rama` renders the full chapters from these, and the
// home page teaser lists the same chapter titles and plates.

export interface RamaChapterMeta {
  id: 'cylinder' | 'neural' | 'bio' | 'robots' | 'space' | 'joy'
  kicker: string
  title: string
}

export interface RamaPhoto {
  src: string
  width: number
  height: number
  alt: string
  chip: string
  caption: string
}

export const ramaPhotoLunar: RamaPhoto = {
  src: '/rama/lunar-life.jpg',
  width: 1536,
  height: 1024,
  alt: 'تصویرسازی رنگی از آدم‌ها و ربات‌های خندان که روی ماه نشسته‌اند و دست تکان می‌دهند؛ زمین در آسمان بالا آمده، مستعمرهٔ مریخ با گنبدهای شیشه‌ای و باغ‌های سبز پیداست و ایستگاه فضایی چرخ‌دار بالای سرشان می‌چرخد.',
  chip: 'ماه · مریخ · ایستگاه',
  caption:
    'زمین از افقِ ماه بالا آمده، آدم‌ها و ربات‌ها روی شن‌های ماه نشسته‌اند و دست تکان می‌دهند؛ آن‌طرف‌تر مریخ با گنبدهای شیشه‌ای و باغ‌های سبزش پیداست و بالای سرِ همه، ایستگاه چرخ‌دار میان نوارهای رنگینِ آسمان می‌چرخد.'
}

export const ramaPhotoMycelium: RamaPhoto = {
  src: '/rama/mycelium-neural.jpg',
  width: 1280,
  height: 960,
  alt: 'جنگلی از قارچ‌های نورانی با کلاهک‌های رنگین‌کمانی و طرح‌های مارپیچی؛ رشته‌های میسلیومی زیر خاک مثل شبکهٔ نورون‌ها و مدارهای الکتریکی می‌درخشند و حباب‌های شبنم میانشان معلق‌اند.',
  chip: 'شبِ میسلیوم',
  caption:
    'کلاهک‌ها طرح‌های رنگین‌کمانی دارند و رشته‌های میسلیومی زیرِ خاک مثل نورون‌ها و مدارها به هم گره خورده‌اند؛ حباب‌های شبنم نور را می‌شکنند و آسمان پر از هاگ و ستاره است.'
}

export const ramaChapterMeta: RamaChapterMeta[] = [
  { id: 'cylinder', kicker: 'فصل یکم · کتاب', title: 'استوانه‌ای که از تاریکی آمد' },
  { id: 'neural', kicker: 'فصل دوم · نورالینک', title: 'ذهنی که سیم‌کشیِ نو دارد' },
  { id: 'bio', kicker: 'فصل سوم · بیولوژی مصنوعی', title: 'بدنی که خودش را از نو می‌سازد' },
  { id: 'robots', kicker: 'فصل چهارم · ربات‌ها', title: 'همسایه‌های مهربان' },
  { id: 'space', kicker: 'فصل پنجم · ماه و مریخ', title: 'خانه‌های بالا و دور' },
  { id: 'joy', kicker: 'فصل ششم · شادی', title: 'رقص زیرِ قارچ‌های نورانی' }
]
