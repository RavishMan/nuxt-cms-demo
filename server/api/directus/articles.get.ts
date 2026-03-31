export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const directusUrl = config.directusUrl || 'http://127.0.0.1:8055'
  const directusToken = config.directusToken || 'nuxt-demo-static-token-2026'

  interface DirectusArticle {
    id: number
    title: string
    slug: string
    summary: string | null
    body: string | null
    author: string | null
    status: string
  }

  interface DirectusResponse {
    data: DirectusArticle[]
  }

  const response = await $fetch<DirectusResponse>(
    `${directusUrl}/items/articles`,
    {
      headers: {
        Authorization: `Bearer ${directusToken}`,
        Accept: 'application/json',
      },
      query: {
        'filter[status][_eq]': 'published',
        'fields': 'id,title,slug,summary,body,author,status',
      },
    }
  )

  // Нормализуем и отдаём только нужные поля
  const articles = (response.data ?? []).map((a) => ({
    id: a.id,
    title: a.title,
    slug: a.slug,
    summary: a.summary,
    body: a.body,
    author: a.author,
  }))

  return articles
})
// fallback already in code
