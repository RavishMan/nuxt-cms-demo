<template>
  <div class="home">
    <div class="hero">
      <h1 class="hero__title">Nuxt 4 × CMS Demo</h1>
      <p class="hero__subtitle">
        Демонстрация четырёх подходов к работе с Headless CMS
      </p>
    </div>

    <div class="cards">
      <NuxtLink to="/strapi-direct" class="card card--strapi">
        <div class="card__badge">Страница 1</div>
        <h2 class="card__title">Strapi → Direct</h2>
        <p class="card__desc">
          Статьи из Strapi через прямой <code>useFetch</code> на клиенте.
          API-ключ виден в браузере — подходит для публичного API.
        </p>
        <div class="card__stack">
          <span class="tag">useFetch</span>
          <span class="tag">Client-side</span>
          <span class="tag">Strapi REST</span>
        </div>
      </NuxtLink>

      <NuxtLink to="/strapi-nitro" class="card card--strapi">
        <div class="card__badge">Страница 2</div>
        <h2 class="card__title">Strapi → Nitro</h2>
        <p class="card__desc">
          Статьи через Nitro server route <code>/api/strapi/articles</code>.
          Ключи и URL Strapi скрыты на сервере.
        </p>
        <div class="card__stack">
          <span class="tag">useFetch</span>
          <span class="tag">Nitro proxy</span>
          <span class="tag">Server-side</span>
        </div>
      </NuxtLink>

      <NuxtLink to="/directus-nitro" class="card card--directus">
        <div class="card__badge">Страница 3</div>
        <h2 class="card__title">Directus → Nitro</h2>
        <p class="card__desc">
          Статьи из Directus через Nitro server route <code>/api/directus/articles</code>.
          Admin-токен Directus скрыт на сервере.
        </p>
        <div class="card__stack">
          <span class="tag">useFetch</span>
          <span class="tag">Nitro proxy</span>
          <span class="tag">Directus REST</span>
        </div>
      </NuxtLink>

      <NuxtLink to="/directus-direct" class="card card--directus">
        <div class="card__badge">Страница 4</div>
        <h2 class="card__title">Directus → Direct</h2>
        <p class="card__desc">
          Статьи из Directus через прямой <code>useFetch</code> на клиенте.
          Запрос идёт напрямую к публичному API Directus.
        </p>
        <div class="card__stack">
          <span class="tag">useFetch</span>
          <span class="tag">Client-side</span>
          <span class="tag">Directus REST</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.hero {
  text-align: center;
  margin-bottom: 48px;
}

.hero__title {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #7c3aed, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 12px;
}

.hero__subtitle {
  font-size: 1.1rem;
  color: #64748b;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.card {
  background: #1a1d2e;
  border: 1px solid #2d3748;
  border-radius: 16px;
  padding: 28px;
  text-decoration: none;
  color: inherit;
  display: block;
  transition: transform 0.15s, border-color 0.15s;
}

.card:hover { transform: translateY(-3px); }

.card--strapi:hover { border-color: #7c3aed; }
.card--directus:hover { border-color: #3b82f6; }

.card__badge {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #4a5568;
  margin-bottom: 10px;
}

.card__title {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.card--strapi .card__title { color: #a78bfa; }
.card--directus .card__title { color: #60a5fa; }

.card__desc {
  font-size: 0.9rem;
  color: #718096;
  line-height: 1.6;
  margin-bottom: 16px;
}

.card__desc code {
  background: #0f1117;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.8rem;
  color: #e2e8f0;
}

.card__stack { display: flex; gap: 6px; flex-wrap: wrap; }

.tag {
  font-size: 0.72rem;
  padding: 3px 10px;
  border-radius: 20px;
  background: #0f1117;
  color: #64748b;
  border: 1px solid #2d3748;
}
</style>
