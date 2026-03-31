<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--strapi">Тендеры · Strapi via Nitro</div>
      <h1 class="page-header__title">Тендеры</h1>
      <p class="page-header__desc">
        Из коллекции <code>Tender</code> Strapi через <code>/api/uzum/tenders</code>.
        PDF документации тендера хранятся в <code>/home/strapi-uploads/</code>.
      </p>
    </div>

    <div v-if="pending" class="loading">Загрузка тендеров…</div>
    <div v-else-if="error" class="error">{{ error.message }}</div>
    <div v-else-if="!tenders?.length" class="loading">Тендеров нет</div>
    <div v-else class="tenders">
      <div v-for="t in tenders" :key="t.id" class="tender">
        <div class="tender__header">
          <div class="tender__status" :class="`tender__status--${t.status}`">
            {{ statusLabel(t.status) }}
          </div>
          <span v-if="t.deadline" class="tender__deadline">
            Дедлайн: {{ formatDate(t.deadline) }}
          </span>
        </div>
        <h2 class="tender__title">{{ t.title }}</h2>
        <div v-if="t.description" class="tender__body">
          <pre class="tender__pre">{{ t.description }}</pre>
        </div>
        <div class="tender__footer">
          <a href="mailto:tender@uzumbank.uz" class="tender__btn">
            Подать заявку
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Tender {
  id: number
  title: string
  description: string | null
  deadline: string | null
  status: string
}

const { data: tenders, pending, error } = await useFetch<Tender[]>('/api/uzum/tenders')

function statusLabel(s: string) {
  const map: Record<string, string> = { open: 'Открыт', closed: 'Закрыт', cancelled: 'Отменён' }
  return map[s] ?? s
}

function formatDate(d: string | null) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<style scoped>
@import '../../assets/page.css';

.tenders { display: flex; flex-direction: column; gap: 16px; }

.tender {
  background: #1a1d2e; border: 1px solid #2d3748;
  border-radius: 14px; padding: 24px 28px;
}

.tender__header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }

.tender__status {
  font-size: 0.72rem; font-weight: 700; text-transform: uppercase;
  padding: 4px 12px; border-radius: 20px;
}
.tender__status--open { background: rgba(16,185,129,0.15); color: #34d399; }
.tender__status--closed { background: rgba(100,116,139,0.15); color: #64748b; }
.tender__status--cancelled { background: rgba(239,68,68,0.1); color: #f87171; }

.tender__deadline { font-size: 0.8rem; color: #f59e0b; }

.tender__title { font-size: 1.1rem; font-weight: 700; color: #e2e8f0; margin-bottom: 14px; }

.tender__body { margin-bottom: 16px; }
.tender__pre {
  font-family: inherit; font-size: 0.88rem; color: #94a3b8;
  white-space: pre-wrap; line-height: 1.7;
}

.tender__footer { border-top: 1px solid #2d3748; padding-top: 16px; }

.tender__btn {
  display: inline-block; padding: 8px 20px; border-radius: 8px;
  background: rgba(59,130,246,0.15); color: #60a5fa;
  border: 1px solid rgba(59,130,246,0.3);
  font-size: 0.85rem; font-weight: 600; text-decoration: none;
  transition: background 0.15s;
}
.tender__btn:hover { background: rgba(59,130,246,0.25); }
</style>
