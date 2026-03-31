export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const strapiUrl = config.strapiUrl || 'http://127.0.0.1:1337'
  const slug = getRouterParam(event, 'slug')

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
    `${strapiUrl}/api/news-list?filters[slug][$eq]=${slug}&pagination[pageSize]=1`,
    { headers: { Accept: 'application/json' } }
  )

  const item = response.data?.[0]
  if (!item) {
    throw createError({ statusCode: 404, statusMessage: 'News not found' })
  }

  return {
    id: item.id,
    title: item.title,
    slug: item.slug,
    type: item.type,
    excerpt: item.excerpt,
    body: item.body,
    publishedOn: item.published_on,
    isFeatured: item.is_featured,
  }
})
