import { VoiceView } from '@/components/VoiceView'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'

export default function VoicePage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="آوا" backHref="/">
        <VoiceView />
      </SubpageLayout>
    </SiteShell>
  )
}
