import { SiteShell } from '@/components/SiteShell'
import { LoginForm } from '@/components/LoginForm'

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ redirect?: string }>
}) {
  const params = await searchParams
  return (
    <SiteShell lang="fa">
      <div className="flex min-h-[70vh] items-center justify-center py-12">
        <LoginForm redirectTo={params.redirect ?? '/admin'} />
      </div>
    </SiteShell>
  )
}
