<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--strapi">Страница 1 · Strapi · Direct</div>
      <h1 class="page-header__title">Статьи Strapi — прямой запрос</h1>
      <p class="page-header__desc">
        Данные запрашиваются клиентом напрямую на
        <code>{{ strapiUrl }}/api/articles</code>.
        Nitro не участвует — браузер делает fetch сам.
      </p>
      <div class="approach">
        <div class="approach__item approach__item--pro">✓ Просто и прозрачно</div>
        <div class="approach__item approach__item--pro">✓ Нет промежуточного слоя</div>
        <div class="approach__item approach__item--con">✗ URL и токены видны клиенту</div>
        <div class="approach__item approach__item--con">✗ Нет кэширования на сервере</div>
      </div>
    </div>

    <div v-if="pending" class="loading">Загрузка статей…</div>
    <div v-else-if="error" class="error">Ошибка: {{ error.message }}</div>
    <div v-else class="articles">
      <article v-for="article in articles" :key="article.id" class="article">
        <div class="article__meta">
          <span class="article__author">{{ article.author || 'Автор неизвестен' }}</span>
          <span class="article__source article__source--strapi">Strapi</span>
        </div>
        <h2 class="article__title">{{ article.title }}</h2>
        <p class="article__summary">{{ article.summary }}</p>
        <div class="article__body" v-if="article.body">
          <pre class="article__pre">{{ article.body }}</pre>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const strapiUrl = config.public.strapiPublicUrl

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

const { data, pending, error } = await useFetch<StrapiResponse>(
  `${strapiUrl}/api/articles`,
  {
    headers: { Accept: 'application/json' },
  }
)

const articles = computed(() => data.value?.data ?? [])
</script>

<style scoped>
@import '../assets/page.css';
</style>
