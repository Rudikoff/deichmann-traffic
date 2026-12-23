<script setup>
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

defineProps({
  data: { type: Object, required: true },
  isActive: { type: Boolean, default: false }
})
const emit = defineEmits(['goToSlide'])

const openIndex = ref(null)

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <div class="faq">
    <h2 class="faq__title">{{ data.title }}</h2>
    <p class="faq__subtitle">{{ data.subtitle }}</p>

    <ul class="faq__list">
      <li
        v-for="(item, index) in data.items"
        :key="item.question"
        class="faq__item"
        :class="{ 'faq__item--open': openIndex === index }"
      >
        <button
          class="faq__question"
          @click="toggle(index)"
          type="button"
        >
          <span class="faq__question-text">{{ item.question }}</span>
          <span class="faq__icon">
            <ChevronDown size="18" />
          </span>
        </button>

        <div v-if="openIndex === index" class="faq__answer">
          {{ item.answer }}
        </div>
      </li>
    </ul>

    <button class="faq__cta" @click="emit('goToSlide', 'contacts')">
      {{ data.cta.text }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.faq {
  width: 100%;
  min-height: 100%;
  padding: clamp(32px, 4vw, 64px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow-x: hidden;

  &__title {
    font-size: clamp(32px, 3.2vw, 56px);
    color: $color-white;
    text-align: center;
    margin-bottom: clamp(8px, 1vw, 16px);
    line-height: 1.1;
    font-weight: 700;
  }

  &__subtitle {
    font-size: clamp(14px, 1.1vw, 18px);
    color: $color-light-gray;
    opacity: 0.7;
    text-align: center;
    margin-bottom: clamp(24px, 3vw, 40px);
    max-width: 600px;
  }

  &__list {
    list-style: none;
    width: 100%;
    max-width: 800px;
    margin-bottom: clamp(24px, 3vw, 40px);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__item {
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.02);
    overflow: hidden;
    transition: all 0.3s ease;

    &:hover {
      border-color: rgba(249, 115, 22, 0.3);
      background: rgba(249, 115, 22, 0.03);
    }

    &--open {
      border-color: $color-accent;
      background: rgba(249, 115, 22, 0.05);
    }
  }

  &__question {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: clamp(12px, 1.2vw, 18px) clamp(16px, 1.5vw, 24px);
    background: transparent;
    border: none;
    color: $color-light-gray;
    font-family: inherit;
    font-size: clamp(14px, 1vw, 16px);
    font-weight: 500;
    text-align: left;
    cursor: pointer;
    transition: color 0.3s ease;

    &:hover {
      color: $color-white;
    }

    .faq__item--open & {
      color: $color-white;
    }
  }

  &__question-text {
    padding-right: 16px;
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: $color-accent;
    transition: transform 0.3s ease;
    flex-shrink: 0;

    .faq__item--open & {
      transform: rotate(180deg);
    }
  }

  &__answer {
    padding: 0 clamp(16px, 1.5vw, 24px) clamp(16px, 1.5vw, 24px);
    font-size: clamp(13px, 0.95vw, 15px);
    color: $color-light-gray;
    opacity: 0.8;
    line-height: 1.6;
    animation: fadeInDown 0.3s ease;
  }

  &__cta {
    background: $color-accent;
    color: $color-white;
    border: none;
    padding: clamp(12px, 1.2vw, 18px) clamp(24px, 2.5vw, 40px);
    font-size: clamp(14px, 1vw, 16px);
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.3s ease;
    font-family: inherit;
    border-radius: 6px;

    &:hover {
      transform: translateY(-3px);
    }
  }
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .faq {
    padding: 20px 20px 60px;
    justify-content: flex-start;

    &__title {
      font-size: 28px;
    }

    &__subtitle {
      font-size: 14px;
      margin-bottom: 20px;
    }

    &__question {
      font-size: 14px;
      padding: 12px 16px;
    }

    &__answer {
      font-size: 13px;
      padding: 0 16px 14px;
    }

    &__cta {
      width: 100%;
    }
  }
}
</style>