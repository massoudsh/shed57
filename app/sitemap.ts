import type { MetadataRoute } from 'next'
import { getAllArchitectures } from '@/lib/architectures'
import { getAllConcepts } from '@/lib/concepts'
import { getAllExperiences } from '@/lib/experiences'
import { getAllObservations } from '@/lib/observers'
import { getAllPlaybooks } from '@/lib/playbooks'
import { getAllPosts } from '@/lib/posts'
import { discoveryPages } from '@/lib/discovery'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: 'monthly' as const,
    priority: 0.7
  }))

  const concepts = getAllConcepts().map((concept) => ({
    url: `${site.url}/concepts/${concept.slug}`,
    lastModified: concept.date,
    changeFrequency: 'monthly' as const,
    priority: 0.6
  }))

  const experiences = getAllExperiences().map((experience) => ({
    url: `${site.url}/experiences/${experience.slug}`,
    lastModified: experience.date,
    changeFrequency: 'monthly' as const,
    priority: 0.6
  }))

  const playbooks = getAllPlaybooks().map((playbook) => ({
    url: `${site.url}/playbook/${playbook.slug}`,
    lastModified: playbook.date,
    changeFrequency: 'monthly' as const,
    priority: 0.6
  }))

  const architectures = getAllArchitectures().map((architecture) => ({
    url: `${site.url}/architecture/${architecture.slug}`,
    lastModified: architecture.date,
    changeFrequency: 'monthly' as const,
    priority: 0.6
  }))

  const observations = getAllObservations().map((observation) => ({
    url: `${site.url}/observers/${observation.slug}`,
    lastModified: observation.date,
    changeFrequency: 'monthly' as const,
    priority: 0.6
  }))

  return [
    ...discoveryPages.filter((page) => page.sitemap).map(({ href }) => ({
      url: href === '/' ? site.url : `${site.url}${href}`
    })),
    ...posts,
    ...experiences,
    ...concepts,
    ...playbooks,
    ...architectures,
    ...observations
  ]
}
