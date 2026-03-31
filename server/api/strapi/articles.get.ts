export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const strapiUrl = config.strapiUrl || 'http://127.0.0.1:1337'

  interface StrapiArticle {
    id: number
    documentId: string
    title: string
    slug: string
    summary: string | null
    body: string | null
    author: string | null
  }

  interface StrapiResponse {
    data: StrapiArticle[]
  }

  const response = await $fetch<StrapiResponse>(`${strapiUrl}/api/articles`, {
    headers: {
      Accept: 'application/json',
    },
  })

  // Нормализуем данные перед отдачей клиенту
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
