export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const strapiUrl = config.strapiUrl || 'http://127.0.0.1:1337'

  const query = getQuery(event)
  const category = query.category as string | undefined

  let url = `${strapiUrl}/api/documents?sort=doc_date:desc&pagination[pageSize]=50&populate=file`
  if (category) {
    url += `&filters[category][$eq]=${category}`
  }

  interface StrapiDoc {
    id: number
    title: string
    slug: string
    category: string
    description: string | null
    doc_date: string | null
    is_current: boolean
    file: { url: string; name: string; size: number } | null
  }

  interface StrapiResponse {
    data: StrapiDoc[]
  }

  const response = await $fetch<StrapiResponse>(url, {
    headers: { Accept: 'application/json' },
  })

  return (response.data ?? []).map((d) => ({
    id: d.id,
    title: d.title,
    slug: d.slug,
    category: d.category,
    description: d.description,
    docDate: d.doc_date,
    isCurrent: d.is_current,
    fileUrl: d.file?.url ?? null,
    fileName: d.file?.name ?? null,
  }))
})
