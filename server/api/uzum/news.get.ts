export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const strapiUrl = config.strapiUrl || 'http://127.0.0.1:1337'

  interface StrapiNews {
    id: number
    documentId: string
    title: string
    slug: string
    type: string
    excerpt: string | null
    body: string | null
    published_on: string | null
    is_featured: boolean
  }

  interface StrapiResponse {
    data: StrapiNews[]
  }

  const response = await $fetch<StrapiResponse>(
    `${strapiUrl}/api/news-list?sort=published_on:desc&pagination[pageSize]=20`,
    { headers: { Accept: 'application/json' } }
  )

  return (response.data ?? []).map((n) => ({
    id: n.id,
    documentId: n.documentId,
    title: n.title,
    slug: n.slug,
    type: n.type,
    excerpt: n.excerpt,
    publishedOn: n.published_on,
    isFeatured: n.is_featured,
  }))
})
