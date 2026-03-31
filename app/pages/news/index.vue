<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--strapi">Новости · Strapi via Nitro</div>
      <h1 class="page-header__title">Новости и пресс-релизы</h1>
      <p class="page-header__desc">Данные из коллекции <code>News</code> Strapi — через Nitro server route <code>/api/uzum/news</code></p>
    </div>

    <div v-if="pending" class="loading">Загрузка новостей…</div>
    <div v-else-if="error" class="error">Ошибка: {{ error.message }}</div>
    <div v-else class="news-list">
      <NuxtLink
        v-for="item in news"
        :key="item.id"
        :to="`/news/${item.slug}`"
        class="news-card"
        :class="{ 'news-card--featured': item.isFeatured }"
      >
        <div class="news-card__meta">
          <span class="news-card__type" :class="`news-card__type--${item.type}`">
            {{ typeLabel(item.type) }}
          </span>
          <span class="news-card__date">{{ formatDate(item.publishedOn) }}</span>
          <span v-if="item.isFeatured" class="news-card__featured">★ Главная</span>
        </div>
        <h2 class="news-card__title">{{ item.title }}</h2>
        <p v-if="item.excerpt" class="news-card__excerpt">{{ item.excerpt }}</p>
        <span class="news-card__link">Читать далее →</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
interface NewsItem {
  id: number
  slug: string
  title: string
  type: string
  excerpt: string | null
  publishedOn: string | null
  isFeatured: boolean
}

const { data: news, pending, error } = await useFetch<NewsItem[]>('/api/uzum/news')

function typeLabel(type: string) {
  const map: Record<string, string> = { news: 'Новость', event: 'Событие', press_release: 'Пресс-релиз' }
  return map[type] ?? type
}

function formatDate(d: string | null) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<style scoped>
@import '../../assets/page.css';

.news-list { display: flex; flex-direction: column; gap: 14px; }

.news-card {
  display: block;
  background: #1a1d2e;
  border: 1px solid #2d3748;
  border-radius: 14px;
  padding: 22px 26px;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.15s, transform 0.15s;
}

.news-card:hover { border-color: #7c3aed; transform: translateX(4px); }
.news-card--featured { border-left: 3px solid #7c3aed; }

.news-card__meta { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; flex-wrap: wrap; }

.news-card__type {
  font-size: 0.7rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: 0.5px; padding: 3px 10px; border-radius: 20px;
}
.news-card__type--news { background: rgba(124,58,237,0.15); color: #a78bfa; }
.news-card__type--event { background: rgba(59,130,246,0.15); color: #60a5fa; }
.news-card__type--press_release { background: rgba(16,185,129,0.15); color: #34d399; }

.news-card__date { font-size: 0.8rem; color: #4a5568; }
.news-card__featured { font-size: 0.75rem; color: #f59e0b; }

.news-card__title { font-size: 1.1rem; font-weight: 700; color: #e2e8f0; margin-bottom: 8px; }
.news-card__excerpt { font-size: 0.88rem; color: #718096; margin-bottom: 12px; line-height: 1.6; }
.news-card__link { font-size: 0.82rem; color: #7c3aed; font-weight: 600; }
</style>
