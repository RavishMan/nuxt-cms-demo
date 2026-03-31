<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--strapi">Страница 2 · Strapi · Nitro</div>
      <h1 class="page-header__title">Статьи Strapi — через Nitro</h1>
      <p class="page-header__desc">
        Браузер делает запрос на <code>/api/strapi/articles</code> (наш Nitro).
        Nitro на сервере проксирует к Strapi, скрывая его адрес и токен.
      </p>
      <div class="approach">
        <div class="approach__item approach__item--pro">✓ URL Strapi скрыт от клиента</div>
        <div class="approach__item approach__item--pro">✓ Токены и секреты на сервере</div>
        <div class="approach__item approach__item--pro">✓ Можно добавить кэш, трансформации</div>
        <div class="approach__item approach__item--con">✗ Дополнительный слой запроса</div>
      </div>
    </div>

    <div v-if="pending" class="loading">Загрузка статей…</div>
    <div v-else-if="error" class="error">Ошибка: {{ error.message }}</div>
    <div v-else class="articles">
      <article v-for="article in articles" :key="article.id" class="article">
        <div class="article__meta">
          <span class="article__author">{{ article.author || 'Автор неизвестен' }}</span>
          <span class="article__source article__source--strapi">Strapi via Nitro</span>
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
interface Article {
  id: number
  title: string
  summary: string | null
  body: string | null
  author: string | null
}

const { data: articles, pending, error } = await useFetch<Article[]>(
  '/api/strapi/articles'
)
</script>

<style scoped>
@import '../assets/page.css';
</style>
