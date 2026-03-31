export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const strapiUrl = config.strapiUrl || 'http://127.0.0.1:1337'

  interface StrapiVacancy {
    id: number
    documentId: string
    title: string
    slug: string
    department: string | null
    location: string | null
    description: string | null
    requirements: string | null
    is_active: boolean
  }

  interface StrapiResponse {
    data: StrapiVacancy[]
  }

  const response = await $fetch<StrapiResponse>(
    `${strapiUrl}/api/vacancies?filters[is_active][$eq]=true&sort=createdAt:desc`,
    { headers: { Accept: 'application/json' } }
  )

  return (response.data ?? []).map((v) => ({
    id: v.id,
    documentId: v.documentId,
    title: v.title,
    slug: v.slug,
    department: v.department,
    location: v.location,
    description: v.description,
    requirements: v.requirements,
  }))
})
