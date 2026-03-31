export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const strapiUrl = config.strapiUrl || 'http://127.0.0.1:1337'

  interface StrapiTender {
    id: number
    documentId: string
    title: string
    slug: string
    description: string | null
    deadline: string | null
    tender_status: string
  }

  interface StrapiResponse {
    data: StrapiTender[]
  }

  const response = await $fetch<StrapiResponse>(
    `${strapiUrl}/api/tenders?sort=deadline:desc&pagination[pageSize]=20`,
    { headers: { Accept: 'application/json' } }
  )

  return (response.data ?? []).map((t) => ({
    id: t.id,
    documentId: t.documentId,
    title: t.title,
    slug: t.slug,
    description: t.description,
    deadline: t.deadline,
    status: t.tender_status,
  }))
})
