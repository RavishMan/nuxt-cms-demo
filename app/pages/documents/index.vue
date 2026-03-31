<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--strapi">Документы · Strapi via Nitro</div>
      <h1 class="page-header__title">Документы банка</h1>
      <p class="page-header__desc">
        PDF-документы из коллекции <code>Document</code> Strapi — устав, лицензия, отчётность.
        Файлы хранятся в <code>/home/strapi-uploads/</code> на сервере.
      </p>
    </div>

    <!-- Фильтр по категории -->
    <div class="filters">
      <button
        v-for="cat in categories"
        :key="cat.value"
        class="filter-btn"
        :class="{ 'filter-btn--active': activeCategory === cat.value }"
        @click="activeCategory = cat.value"
      >
        {{ cat.label }}
      </button>
    </div>

    <div v-if="pending" class="loading">Загрузка документов…</div>
    <div v-else-if="error" class="error">Ошибка: {{ error.message }}</div>
    <div v-else class="doc-list">
      <div
        v-for="doc in filteredDocs"
        :key="doc.id"
        class="doc-item"
        :class="{ 'doc-item--current': doc.isCurrent }"
      >
        <div class="doc-item__icon">📄</div>
        <div class="doc-item__info">
          <div class="doc-item__meta">
            <span class="doc-item__cat">{{ categoryLabel(doc.category) }}</span>
            <span v-if="doc.isCurrent" class="doc-item__badge">Актуальный</span>
            <span v-if="doc.docDate" class="doc-item__date">{{ formatDate(doc.docDate) }}</span>
          </div>
          <h3 class="doc-item__title">{{ doc.title }}</h3>
          <p v-if="doc.description" class="doc-item__desc">{{ doc.description }}</p>
        </div>
        <div class="doc-item__actions">
          <a
            v-if="doc.fileUrl"
            :href="`https://strapi.claus.nightly-proxy.work${doc.fileUrl}`"
            target="_blank"
            class="doc-btn"
          >
            ⬇ Скачать PDF
          </a>
          <span v-else class="doc-btn doc-btn--disabled">Файл не загружен</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface DocItem {
  id: number
  title: string
  category: string
  description: string | null
  docDate: string | null
  isCurrent: boolean
  fileUrl: string | null
  fileName: string | null
}

const { data: docs, pending, error } = await useFetch<DocItem[]>('/api/uzum/documents')

const categories = [
  { value: '', label: 'Все' },
  { value: 'charter', label: 'Устав' },
  { value: 'license', label: 'Лицензия' },
  { value: 'reporting', label: 'Отчётность' },
  { value: 'tariff', label: 'Тарифы' },
  { value: 'auditing', label: 'Аудит' },
  { value: 'corporate_governance', label: 'Управление' },
  { value: 'development_strategy', label: 'Стратегия' },
]

const activeCategory = ref('')

const filteredDocs = computed(() => {
  const list = docs.value ?? []
  if (!activeCategory.value) return list
  return list.filter((d) => d.category === activeCategory.value)
})

const categoryLabels: Record<string, string> = {
  charter: 'Устав', license: 'Лицензия', reporting: 'Отчётность',
  tariff: 'Тарифы', auditing: 'Аудит', corporate_governance: 'Корп. управление',
  development_strategy: 'Стратегия', essential_facts: 'Существенные факты',
  financial_data: 'Финансовые данные', dividends: 'Дивиденды', other: 'Прочее',
}

function categoryLabel(cat: string) {
  return categoryLabels[cat] ?? cat
}

function formatDate(d: string | null) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<style scoped>
@import '../../assets/page.css';

.filters { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 28px; }

.filter-btn {
  padding: 6px 16px; border-radius: 20px; border: 1px solid #2d3748;
  background: #1a1d2e; color: #64748b; font-size: 0.82rem;
  cursor: pointer; transition: all 0.15s;
}
.filter-btn:hover { border-color: #7c3aed; color: #a78bfa; }
.filter-btn--active { background: rgba(124,58,237,0.15); border-color: #7c3aed; color: #a78bfa; }

.doc-list { display: flex; flex-direction: column; gap: 12px; }

.doc-item {
  display: flex; align-items: flex-start; gap: 16px;
  background: #1a1d2e; border: 1px solid #2d3748;
  border-radius: 12px; padding: 18px 20px;
  transition: border-color 0.15s;
}
.doc-item:hover { border-color: #4a5568; }
.doc-item--current { border-left: 3px solid #34d399; }

.doc-item__icon { font-size: 1.5rem; flex-shrink: 0; margin-top: 2px; }
.doc-item__info { flex: 1; }

.doc-item__meta { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; flex-wrap: wrap; }

.doc-item__cat {
  font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;
  padding: 2px 8px; border-radius: 10px; background: #0f1117; color: #64748b;
}
.doc-item__badge {
  font-size: 0.7rem; padding: 2px 8px; border-radius: 10px;
  background: rgba(16,185,129,0.1); color: #34d399; border: 1px solid rgba(16,185,129,0.2);
}
.doc-item__date { font-size: 0.78rem; color: #4a5568; }

.doc-item__title { font-size: 1rem; font-weight: 600; color: #e2e8f0; margin-bottom: 4px; }
.doc-item__desc { font-size: 0.83rem; color: #64748b; line-height: 1.5; }

.doc-item__actions { flex-shrink: 0; }

.doc-btn {
  display: inline-block; padding: 8px 16px; border-radius: 8px;
  background: rgba(124,58,237,0.15); color: #a78bfa; border: 1px solid rgba(124,58,237,0.3);
  font-size: 0.82rem; font-weight: 600; text-decoration: none; white-space: nowrap;
  transition: background 0.15s;
}
.doc-btn:hover { background: rgba(124,58,237,0.25); }
.doc-btn--disabled { color: #4a5568; background: #0f1117; border-color: #2d3748; cursor: default; }
</style>
