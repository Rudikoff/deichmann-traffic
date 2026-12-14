<script setup>
import { getImage } from '@/utils/images'
import ContactForm from '@/components/ContactForm.vue'
import LegalModal from '@/components/LegalModal.vue'
import { ref } from 'vue'

const isLegalOpen = ref(false)
const legalType = ref('policy')

function openLegal(type) {
  legalType.value = type
  isLegalOpen.value = true
}

defineProps({
  data: { type: Object, required: true },
  isActive: { type: Boolean, default: false }
})
</script>

<template>
  <div class="contacts">
    <div class="contacts__left">
      <h2 class="contacts__name">{{ data.name }}</h2>
      <div class="contacts__divider"></div>
      <p class="contacts__tagline">{{ data.tagline }}</p>
      <p v-if="data.legal" class="contacts__legal">{{ data.legal }}</p>

      <!-- Телефон — крупный, оранжевый -->
      <a
        :href="`tel:${data.phone.replace(/\D/g, '')}`"
        class="contacts__phone"
      >
        {{ data.phone }}
      </a>

      <!-- Email и ВК — в одну линию -->
      <div class="contacts__links">
        <a
          v-if="data.email"
          :href="`mailto:${data.email}`"
          class="contacts__link"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          <span>Email</span>
        </a>

        <a
          v-if="data.vk"
          :href="data.vk"
          target="_blank"
          rel="noopener noreferrer"
          class="contacts__link"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="m9.489.004.729-.003h3.564l.73.003.914.01.433.007.418.011.403.014.388.016.374.021.36.025.345.03.333.033c1.74.196 2.933.616 3.833 1.516.9.9 1.32 2.092 1.516 3.833l.034.333.029.346.025.36.02.373.025.588.012.41.013.644.009.915.004.98-.001 3.313-.003.73-.01.914-.007.433-.011.418-.014.403-.016.388-.021.374-.025.36-.03.345-.033.333c-.196 1.74-.616 2.933-1.516 3.833-.9.9-2.092 1.32-3.833 1.516l-.333.034-.346.029-.36.025-.373.02-.588.025-.41.012-.644.013-.915.009-.98.004-3.313-.001-.73-.003-.914-.01-.433-.007-.418-.011-.403-.014-.388-.016-.374-.021-.36-.025-.345-.03-.333-.033c-1.74-.196-2.933-.616-3.833-1.516-.9-.9-1.32-2.092-1.516-3.833l-.034-.333-.029-.346-.025-.36-.02-.373-.025-.588-.012-.41-.013-.644-.009-.915-.004-.98.001-3.313.003-.73.01-.914.007-.433.011-.418.014-.403.016-.388.021-.374.025-.36.03-.345.033-.333c.196-1.74.616-2.933 1.516-3.833.9-.9 2.092-1.32 3.833-1.516l.333-.034.346-.029.36-.025.373-.02.588-.025.41-.012.644-.013.915-.009ZM6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z"/>
          </svg>
          <span>Написать в ВК</span>
        </a>
      </div>

      <ContactForm />
      <div class="contacts__legal-links">
        <button @click="openLegal('policy')" class="contacts__legal-btn">Политика обработки ПДн</button>
        <button @click="openLegal('consent')" class="contacts__legal-btn">Согласие на обработку</button>
      </div>
    </div>

    <div class="contacts__right">
      <img :src="getImage(data.photo)" :alt="data.name" />
    </div>
  </div>
  <LegalModal 
    :visible="isLegalOpen" 
    :type="legalType" 
    @close="isLegalOpen = false" 
  />
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.contacts {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  width: 100%;
  height: 100%;
  align-items: center;
  padding: clamp(40px, 5vw, 100px);
  gap: clamp(40px, 5vw, 80px);
  overflow: hidden;

  &__left {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  &__name {
    font-size: clamp(40px, 4vw, 72px);
    color: $color-white;
    margin-bottom: clamp(8px, 1vw, 14px);
    line-height: 1.05;
    font-weight: 700;
  }

  &__tagline {
    font-size: clamp(16px, 1.3vw, 22px);
    color: $color-light-gray;
    opacity: 0.8;
    margin-bottom: clamp(8px, 1vw, 14px);
    line-height: 1.4;
  }

  &__phone {
    display: inline-block;
    font-size: clamp(24px, 2.2vw, 38px);
    color: $color-accent;
    text-decoration: none;
    font-weight: 700;
    margin-bottom: clamp(8px, 1vw, 14px);
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 0.8;
    }
  }

  &__links {
    display: flex;
    gap: clamp(10px, 1vw, 14px);
    margin-bottom: clamp(24px, 3vw, 40px);
    flex-wrap: wrap;
  }

  &__link {
    display: inline-flex;
    align-items: center;
    gap: 8px;

    padding: clamp(10px, 1vw, 14px) clamp(14px, 1.3vw, 20px);

    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;

    color: $color-light-gray;
    text-decoration: none;
    font-size: clamp(13px, 1vw, 15px);
    font-weight: 500;

    transition: all 0.3s ease;

    svg {
      flex-shrink: 0;
      color: $color-accent;
    }

    &:hover {
      background: rgba(249, 115, 22, 0.08);
      border-color: $color-accent;
      color: $color-white;
      transform: translateX(4px);
    }
  }

  &__right {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;

    img {
      max-width: 100%;
      max-height: 80vh;
      border-radius: 16px;
      object-fit: cover;
    }
  }
  &__divider {
    width: 100px;
    height: 1px;
    background: $color-accent;
    margin-bottom: clamp(8px, 1vw, 14px);
    position: relative;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      background: $color-accent;
      box-shadow: 0 0 12px $color-accent;
      opacity: 0.5;
    }
  }
  &__legal {
    font-size: clamp(11px, 0.85vw, 13px);
    color: $color-light-gray;
    opacity: 0.6;
    line-height: 1.4;
    margin-top: clamp(4px, 0.5vw, 8px);    /* маленький отступ сверху */
    margin-bottom: clamp(8px, 1vw, 14px); /* маленький отступ снизу */
  }
}
@media (max-width: 768px) {
  .contacts {
    grid-template-columns: 1fr;
    padding: 24px;
    gap: 24px;

    &__name {
      font-size: 28px;
    }

    &__tagline {
      font-size: 14px;
    }

    &__phone {
      font-size: 24px;
      margin-bottom: 20px;
    }

    &__right {
      display: none;
    }
  }
  .contacts__phone {
    font-size: 22px;
    margin-bottom: 12px;
  }

  .contacts__links {
    gap: 8px;
    margin-bottom: 20px;
  }

  .contacts__link {
    padding: 10px 12px;
    font-size: 12px;
    flex: 1;
    justify-content: center;
  }
}
.contacts__legal-links {
  display: flex;
  gap: 16px;
  margin-top: 16px;
  margin-bottom: 16px;
}
.contacts__legal-btn {
  background: none;
  border: none;
  color: $color-light-gray;
  text-decoration: underline;
  font-size: 12px;
  cursor: pointer;
  opacity: 0.7;
  padding: 0;
  text-align: center; /* ← на всякий случай */
  &:hover { opacity: 1; }
}
</style>