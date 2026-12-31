// Shared metadata for the Ramaland section: the seven chapter titles used on
// `/rama` and the captionless home showcase plates.

export interface RamaChapterMeta {
  id: 'cylinder' | 'neural' | 'bio' | 'robots' | 'space' | 'joy' | 'passerby'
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

export const ramaPhotoMossGiant: RamaPhoto = {
  src: '/rama/moss-giant.jpg',
  width: 1536,
  height: 1024,
  alt: 'غولِ غول‌پیکرِ خزه‌پوش با پشتی پر از سرخس و دو درخت که در دشت سبز قدم می‌زند؛ درِ چوبی گرد و پنجرهٔ کوچکِ روشن روی پهلو دارد و کودکی با شنل و رباتی سفید و گرد کنارش راه می‌روند.',
  chip: 'غول خزه‌پوش',
  caption:
    'موجودی آرام و غول‌پیکر با پشتِ خزه‌پوش، سرخس و دو درخت، درِ چوبی و پنجره‌ای کوچک و گرم؛ کودکی با شنل و رباتی سفید و گرد کنارش قدم می‌زنند و دهکده‌ای با خانه‌های کرم‌رنگ در دوردست پیداست. نه نئونی، نه برقی، فقط خزه و غروب.'
}

export const ramaPhotoPasserby: RamaPhoto = {
  src: '/rama/passerby-village.jpg',
  width: 1024,
  height: 1024,
  alt: '«رهگذر» با چفیهٔ شطرنجی، عینک آفتابی و پیراهن زیتونی کنار گربه‌ای سیاه با کلاه و کراوات قرمز روی تپه‌ای مشرف به دهکده نشسته؛ دهکده با خانه‌های کاشی‌سرخ، چادرهای رنگارنگ، قلعه‌ای بر تپه و رودخانه‌ای در دوردست زیر نور غروب پیداست.',
  chip: '«رهگذر» · دهکده',
  caption:
    '«رهگذر» با چفیهٔ شطرنجی و عینک آفتابی و گربهٔ سیاهِ کلاه‌به‌سر و کراوات‌قرمز روی تپه‌ای نشسته‌اند؛ پایین‌تر، دهکده با خانه‌های کاشی‌سرخ، چادرهای رنگارنگ، قلعه‌ای بر تپه و رودخانه‌ای زیر نور غروب است و «تو را خواهم دید» در افق روشن انتظار می‌کشد.'
}

export interface RamaArtwork {
  src: string
  width: number
  height: number
  alt: string
  /** Featured plate on the home showcase (Max). */
  feature?: boolean
}

const artwork = (src: string, alt: string, feature = false): RamaArtwork => ({
  src,
  width: 1536,
  height: 1024,
  alt,
  feature
})

// Shared photo plates (no captions on the page): the two earlier Rama plates
// plus the rich-cat street series produced for the home showcase and the
// Max + passerby + boy limousine scene.
export const ramaShowcase: RamaArtwork[] = [
  artwork(
    '/rama/max-boss-cat.jpg',
    'مکس، گربهٔ نارنجی با کت‌وشلوار مشکی و پاپیون؛ روی قلادهٔ طلایی‌اش پلاکی با نام Max نشسته و گربه‌های دیگر با کت‌وشلوار مشکی پشت سرش تعظیم می‌کنند.',
    true
  ),
  artwork(
    '/rama/lunar-life.jpg',
    'تصویرسازی رنگی از آدم‌ها و ربات‌های خندان که روی ماه نشسته‌اند و دست تکان می‌دهند؛ زمین در آسمان بالا آمده، مستعمرهٔ مریخ با گنبدهای شیشه‌ای و باغ‌های سبز پیداست و ایستگاه فضایی چرخ‌دار بالای سرشان می‌چرخد.'
  ),
  artwork(
    '/rama/mycelium-neural.jpg',
    'جنگلی از قارچ‌های نورانی با کلاهک‌های رنگین‌کمانی و طرح‌های مارپیچی؛ رشته‌های میسلیومی زیر خاک مثل شبکهٔ نورون‌ها و مدارهای الکتریکی می‌درخشند و حباب‌های شبنم میانشان معلق‌اند.'
  ),
  artwork(
    '/rama/rich-cats-street.jpg',
    'خیابان شلوغ و پرنور شبی با درخت‌های نخل؛ لیموزین مشکی دم در ایستاده و گربه‌های پولدار با کت‌وشلوار مشکی، عینک آفتابی و کیف‌های خرید طلایی از آن پیاده می‌شوند.'
  ),
  artwork(
    '/rama/charter-limo.jpg',
    'داخل لیموزین مشکی؛ مکس، گربهٔ نارنجی با کت‌وشلوار مشکی و پاپیون و قلادهٔ طلایی Max، کنار رهگذر با چفیهٔ شطرنجی و عینک آفتابی نشسته و دست رهگذر روی شانهٔ اوست؛ پسر با پیراهن روشن روبه‌روی آن‌ها پشت میز گرد کارت‌بازی نشسته و هر سه کارت در دست دارند. روی میز دو دسته کارت، چند سکهٔ طلا و دو ژتون گرد است و در تمام قاب فقط یک گربه دیده می‌شود.'
  ),
  artwork(
    '/rama/moss-giant.jpg',
    'غولِ غول‌پیکرِ خزه‌پوش با پشتی پر از سرخس و دو درخت که در دشت سبز قدم می‌زند؛ درِ چوبی گرد و پنجرهٔ کوچکِ روشن روی پهلو دارد و کودکی با شنل و رباتی سفید و گرد کنارش راه می‌روند.'
  )
]

export const ramaChapterMeta: RamaChapterMeta[] = [
  { id: 'cylinder', kicker: 'فصل یکم · کتاب', title: 'استوانه‌ای که از تاریکی آمد' },
  { id: 'neural', kicker: 'فصل دوم · نورالینک', title: 'ذهنی که سیم‌کشیِ نو دارد' },
  { id: 'bio', kicker: 'فصل سوم · بیولوژی مصنوعی', title: 'بدنی که خودش را از نو می‌سازد' },
  { id: 'robots', kicker: 'فصل چهارم · ربات‌ها', title: 'همسایه‌های مهربان' },
  { id: 'space', kicker: 'فصل پنجم · ماه و مریخ', title: 'خانه‌های بالا و دور' },
  { id: 'joy', kicker: 'فصل ششم · شادی', title: 'رقص زیرِ قارچ‌های نورانی' },
  { id: 'passerby', kicker: 'فصل هفتم · «رهگذر»', title: 'تو را خواهم دید' }
]
