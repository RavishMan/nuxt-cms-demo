export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const strapiUrl = config.strapiUrl || 'http://127.0.0.1:1337'

  interface StrapiTariff {
    id: number
    title: string
    effective_date: string
    locale_code: string
    note: string | null
    file: { url: string; name: string } | null
  }

  interface StrapiResponse {
    data: StrapiTariff[]
  }

  const response = await $fetch<StrapiResponse>(
    `${strapiUrl}/api/tariff-archives?sort=effective_date:desc&pagination[pageSize]=20&populate=file`,
    { headers: { Accept: 'application/json' } }
  )

  return (response.data ?? []).map((t) => ({
    id: t.id,
    title: t.title,
    effectiveDate: t.effective_date,
    localeCode: t.locale_code,
    note: t.note,
    fileUrl: t.file?.url ?? null,
    fileName: t.file?.name ?? null,
  }))
})
