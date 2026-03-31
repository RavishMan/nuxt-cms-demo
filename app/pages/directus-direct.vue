<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--directus">Страница 4 · Directus · Direct</div>
      <h1 class="page-header__title">Статьи Directus — прямой запрос</h1>
      <p class="page-header__desc">
        Данные запрашиваются клиентом напрямую на
        <code>{{ directusUrl }}/items/articles</code>.
        Для публичного доступа роль Public должна иметь read-права на коллекцию.
      </p>
      <div class="approach">
        <div class="approach__item approach__item--pro">✓ Простота — нет серверного слоя</div>
        <div class="approach__item approach__item--pro">✓ Directus поддерживает публичный доступ</div>
        <div class="approach__item approach__item--con">✗ URL Directus виден клиенту</div>
        <div class="approach__item approach__item--con">✗ Нужно настраивать Public permissions</div>
      </div>
    </div>

    <div v-if="pending" class="loading">Загрузка статей…</div>
    <div v-else-if="error" class="error">Ошибка: {{ error.message }}</div>
    <div v-else class="articles">
      <article v-for="article in articles" :key="article.id" class="article">
        <div class="article__meta">
          <span class="article__author">{{ article.author || 'Автор неизвестен' }}</span>
          <span class="article__source article__source--directus">Directus</span>
        </div>
        <h2 class="article__title">{{ article.title }}</h2>
        <p class="article__summary">{{ article.summary }}</p>
        <div v-if="article.body" class="article__body">
          <pre class="article__pre">{{ article.body }}</pre>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const directusUrl = config.public.directusPublicUrl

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

// viewer-public-token-2026 — статический read-only токен для Directus
// В реальном проекте получать через useCookie или publicRuntimeConfig
const { data, pending, error } = await useFetch<DirectusResponse>(
  `${directusUrl}/items/articles`,
  {
    headers: {
      Accept: 'application/json',
      Authorization: 'Bearer viewer-public-token-2026',
    },
  }
)

const articles = computed(() => data.value?.data ?? [])
</script>

<style scoped>
@import '../assets/page.css';
</style>
