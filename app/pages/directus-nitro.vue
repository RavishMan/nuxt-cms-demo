<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--directus">Страница 3 · Directus · Nitro</div>
      <h1 class="page-header__title">Статьи Directus — через Nitro</h1>
      <p class="page-header__desc">
        Браузер делает запрос на <code>/api/directus/articles</code> (наш Nitro).
        Nitro проксирует к Directus с admin-токеном, скрытым на сервере.
      </p>
      <div class="approach">
        <div class="approach__item approach__item--pro">✓ Admin-токен Directus скрыт</div>
        <div class="approach__item approach__item--pro">✓ Полный контроль над данными</div>
        <div class="approach__item approach__item--pro">✓ Можно фильтровать поля на сервере</div>
        <div class="approach__item approach__item--con">✗ Дополнительный слой запроса</div>
      </div>
    </div>

    <div v-if="pending" class="loading">Загрузка статей…</div>
    <div v-else-if="error" class="error">Ошибка: {{ error.message }}</div>
    <div v-else class="articles">
      <article v-for="article in articles" :key="article.id" class="article">
        <div class="article__meta">
          <span class="article__author">{{ article.author || 'Автор неизвестен' }}</span>
          <span class="article__source article__source--directus">Directus via Nitro</span>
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
  '/api/directus/articles'
)
</script>

<style scoped>
@import '../assets/page.css';
</style>
