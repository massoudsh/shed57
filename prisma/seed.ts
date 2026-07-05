import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // ── 1. Users ─────────────────────────────────────────────────────────────
  const adminPassword  = await bcrypt.hash(process.env.ADMIN_PASSWORD  || 'admin123', 12)
  const user1Password  = await bcrypt.hash('user1pass', 12)
  const user2Password  = await bcrypt.hash('user2pass', 12)

  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@massoud.dev' },
    update: {},
    create: {
      email:         process.env.ADMIN_EMAIL || 'admin@massoud.dev',
      username:      'massoud',
      password:      adminPassword,
      name:          'Massoud Shemirani',
      bio:           'نویسنده و خالق سوله ۵۷',
      role:          'ADMIN',
      isActive:      true,
      emailVerified: true,
    },
  })

  const user1 = await prisma.user.upsert({
    where: { email: 'ali@example.com' },
    update: {},
    create: {
      email:    'ali@example.com',
      username: 'ali_reader',
      password: user1Password,
      name:     'علی رضایی',
      role:     'USER',
      isActive: true,
    },
  })

  const user2 = await prisma.user.upsert({
    where: { email: 'sara@example.com' },
    update: {},
    create: {
      email:    'sara@example.com',
      username: 'sara_writer',
      password: user2Password,
      name:     'سارا محمدی',
      role:     'USER',
      isActive: true,
    },
  })

  console.log('✅ Users created:', admin.email, user1.email, user2.email)

  // ── 2. Tags ───────────────────────────────────────────────────────────────
  const tagData = [
    { name: 'فلسفه',     slug: 'philosophy',   description: 'اندیشه و تأمل' },
    { name: 'زندگی',     slug: 'life',          description: 'روایت‌های روزمره' },
    { name: 'معماری',    slug: 'architecture',  description: 'فضا و طراحی' },
    { name: 'فناوری',    slug: 'technology',    description: 'دنیای دیجیتال' },
  ]

  const tags: Record<string, { id: string }> = {}
  for (const t of tagData) {
    tags[t.slug] = await prisma.tag.upsert({
      where: { slug: t.slug }, update: {}, create: t,
    })
  }

  console.log('✅ Tags created')

  // ── 3. Categories ─────────────────────────────────────────────────────────
  const catData = [
    { name: 'اندیشه',  slug: 'thought',   description: 'تأملات درونی' },
    { name: 'روایت',   slug: 'narrative', description: 'داستان‌های واقعی' },
  ]

  const cats: Record<string, { id: string }> = {}
  for (const c of catData) {
    cats[c.slug] = await prisma.category.upsert({
      where: { slug: c.slug }, update: {}, create: c,
    })
  }

  console.log('✅ Categories created')

  // ── 4. Posts (3 mock) ─────────────────────────────────────────────────────
  const post1 = await prisma.post.upsert({
    where: { slug: 'soole-57-aghaz' },
    update: {},
    create: {
      title:        'سوله ۵۷ — آغاز',
      slug:         'soole-57-aghaz',
      content:      `# سوله ۵۷ — آغاز\n\nاین اولین نوشته‌ای است که از این فضای ذهنی بیرون می‌آید.\nسوله‌ای که در آن افکار شکل می‌گیرند، چرخ می‌زنند، و گاهی خاک می‌شوند.\n\n## چرا سوله؟\n\nسوله فضایی خشن، صادق، و بی‌تزئین است. درست مثل افکار خام.\n\n> «هر آغازی نوعی مرگ است — مرگِ نبودن.»`,
      excerpt:      'اولین نوشته از فضای ذهنی سوله ۵۷.',
      status:       'PUBLISHED',
      publishedAt:  new Date('2026-01-10T09:00:00Z'),
      viewCount:    142,
      authorId:     admin.id,
      tags:         { create: [{ tagId: tags['philosophy'].id }, { tagId: tags['life'].id }] },
      categories:   { create: [{ categoryId: cats['thought'].id }] },
    },
  })

  const post2 = await prisma.post.upsert({
    where: { slug: 'faza-va-zendegi' },
    update: {},
    create: {
      title:        'فضا و زندگی',
      slug:         'faza-va-zendegi',
      content:      `# فضا و زندگی\n\nمعماری‌ای که در آن زندگی می‌کنیم، ما را شکل می‌دهد.\nاین نوشته تلاشی است برای فهمیدنِ رابطه‌ی میان فضا و هویت.\n\n## سوله به‌مثابه استعاره\n\nسوله‌ای بدون دیوارهای تزئینی. فضای خالی که صدا در آن می‌پیچد.\n\n1. خلوت\n2. صدا\n3. نور`,
      excerpt:      'رابطه‌ی میان فضای معماری و هویت انسانی.',
      status:       'PUBLISHED',
      publishedAt:  new Date('2026-02-20T11:30:00Z'),
      viewCount:    87,
      authorId:     admin.id,
      tags:         { create: [{ tagId: tags['architecture'].id }] },
      categories:   { create: [{ categoryId: cats['narrative'].id }] },
    },
  })

  const post3 = await prisma.post.upsert({
    where: { slug: 'digital-va-haghighat' },
    update: {},
    create: {
      title:        'دیجیتال و حقیقت',
      slug:         'digital-va-haghighat',
      content:      `# دیجیتال و حقیقت\n\nآیا آنچه آنلاین می‌بینیم واقعی است؟\nاین پرسش ساده‌ای نیست — و پاسخ آن هم ساده نخواهد بود.\n\n## لایه‌های واقعیت\n\n- واقعیتِ فیزیکی\n- واقعیتِ دیجیتال\n- واقعیتِ ذهنی\n\n*این پست هنوز در حال نگارش است.*`,
      excerpt:      'تأملی درباره واقعیت در عصر دیجیتال.',
      status:       'DRAFT',
      publishedAt:  null,
      viewCount:    0,
      authorId:     admin.id,
      tags:         { create: [{ tagId: tags['technology'].id }, { tagId: tags['philosophy'].id }] },
      categories:   { create: [{ categoryId: cats['thought'].id }] },
    },
  })

  console.log('✅ Posts created:', post1.slug, post2.slug, post3.slug)

  // ── 5. Comments (with nested reply) ───────────────────────────────────────
  const comment1 = await prisma.comment.upsert({
    where: { id: 'mock-comment-001' },
    update: {},
    create: {
      id:         'mock-comment-001',
      content:    'خیلی زیبا نوشتی. این جمله که «هر آغازی نوعی مرگ است» عمیقاً لمسم کرد.',
      isApproved: true,
      authorId:   user1.id,
      postId:     post1.id,
    },
  })

  // Reply to comment1
  await prisma.comment.upsert({
    where: { id: 'mock-comment-002' },
    update: {},
    create: {
      id:         'mock-comment-002',
      content:    'ممنون علی جان. این جمله‌ای است که مدت‌هاست ذهنم را مشغول کرده.',
      isApproved: true,
      authorId:   admin.id,
      postId:     post1.id,
      parentId:   comment1.id,
    },
  })

  await prisma.comment.upsert({
    where: { id: 'mock-comment-003' },
    update: {},
    create: {
      id:         'mock-comment-003',
      content:    'فضا و معماری در فرهنگ ایرانی جایگاه ویژه‌ای دارد. پست بعدی‌ات درباره چه خواهد بود؟',
      isApproved: true,
      authorId:   user2.id,
      postId:     post2.id,
    },
  })

  await prisma.comment.upsert({
    where: { id: 'mock-comment-004' },
    update: {},
    create: {
      id:         'mock-comment-004',
      content:    'منتظر ادامه‌اش هستم!',
      isApproved: false, // pending moderation
      authorId:   user1.id,
      postId:     post2.id,
    },
  })

  console.log('✅ Comments created (including 1 reply, 1 pending)')

  // ── 6. Likes ──────────────────────────────────────────────────────────────
  const likeData = [
    { userId: user1.id, postId: post1.id },
    { userId: user2.id, postId: post1.id },
    { userId: admin.id, postId: post1.id },
    { userId: user1.id, postId: post2.id },
    { userId: admin.id, postId: post2.id },
  ]

  for (const like of likeData) {
    await prisma.like.upsert({
      where:  { userId_postId: { userId: like.userId, postId: like.postId } },
      update: {},
      create: like,
    })
  }

  console.log('✅ Likes created (post1: 3 likes, post2: 2 likes, post3: 0 likes)')

  // ── 7. Site Settings ──────────────────────────────────────────────────────
  const settings = [
    { key: 'site_name',        value: 'سوله ۵۷',                               type: 'string' },
    { key: 'site_description', value: 'کارگاه ذهنی Massoud Shemirani',          type: 'string' },
    { key: 'posts_per_page',   value: '10',                                     type: 'number' },
    { key: 'enable_comments',  value: 'true',                                   type: 'boolean' },
    { key: 'enable_search',    value: 'true',                                   type: 'boolean' },
  ]

  for (const s of settings) {
    await prisma.setting.upsert({
      where:  { key: s.key },
      update: { value: s.value, type: s.type },
      create: s,
    })
  }

  console.log('✅ Site settings created')

  console.log('\n🎉 Seeding completed!')
  console.log('   Users  : 3  (1 admin + 2 readers)')
  console.log('   Posts  : 3  (2 published, 1 draft)')
  console.log('   Comments: 4  (3 approved, 1 pending, 1 reply)')
  console.log('   Likes  : 5  (post1=3, post2=2, post3=0)')
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
