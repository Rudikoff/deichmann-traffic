<script setup>
defineProps({
  visible: { type: Boolean, default: false },
  type: { type: String, default: 'policy' } // 'policy' или 'consent'
})
const emit = defineEmits(['close'])

function stopScrollPropagation(event) {
  // Разрешаем скролл внутри самой модалки, но не даём ему уйти наружу
  event.stopPropagation()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="visible" class="legal-modal" @click.self="emit('close')" @wheel.stop @touchmove.stop>
        <div class="legal-modal__content">
          <button class="legal-modal__close" @click="emit('close')">×</button>
          
          <h2 class="legal-modal__title">
            {{ type === 'policy' ? 'Политика обработки персональных данных' : 'Согласие на обработку персональных данных' }}
          </h2>

          <div class="legal-modal__text">
            <!-- Сюда вставь текст из Шага 1 в зависимости от type -->
            <template v-if="type === 'policy'">
              <p><strong>1. Общие положения</strong></p>
              <p>Настоящая Политика обработки персональных данных (далее — Политика) действует в отношении всей информации, которую Оператор может получить о Пользователе во время использования сайта deichmann-traffic.ru.</p>
              <p>Оператор: Индивидуальный предприниматель <strong>Дайхманн Андрей Александрович</strong>, ИНН <strong>525691504257</strong>, ОГРНИП <strong>326527500162035</strong>.</p>
              
              <p><strong>2. Какие данные собираются</strong></p>
              <p>2.1. Данные, которые Пользователь предоставляет сам: Имя, Номер телефона (через форму обратной связи).</p>
              <p>2.2. Данные, которые собираются автоматически: IP-адрес, данные cookie, информация о браузере, данные о посещениях (собираются с помощью сервиса Яндекс.Метрика).</p>

              <p><strong>3. Цели обработки</strong></p>
              <p>3.1. Связь с Пользователем для обсуждения услуг и ответа на заявки.</p>
              <p>3.2. Анализ качества работы сайта и улучшение сервиса (на основе обезличенных данных Метрики).</p>

              <p><strong>4. Правовые основания</strong></p>
              <p>Обработка осуществляется на основании согласия Пользователя (ст. 6 152-ФЗ), которое он дает путем нажатия кнопки «Обсудить проект» и отправки формы.</p>

              <p><strong>5. Хранение и защита</strong></p>
              <p>5.1. Данные хранятся не дольше, чем этого требуют цели обработки, либо до отзыва согласия.</p>
              <p>5.2. Оператор принимает необходимые правовые, организационные и технические меры для защиты данных от неправомерного доступа.</p>

              <p><strong>6. Права Пользователя</strong></p>
              <p>Пользователь вправе запросить информацию об обработке своих данных, потребовать их уточнения или удаления, а также отозвать согласие, направив запрос на start@deichmann-traffic.ru.</p>

              <p><strong>7. Cookie</strong></p>
              <p>Сайт использует файлы cookie и счетчики аналитики (Яндекс.Метрика) для сбора технической информации о посещениях. Продолжая использовать сайт, Пользователь соглашается с этим.</p>
            </template>
            <template v-else>
              <p>Настоящим я, субъект персональных данных, даю согласие ИП Дайхманн Андрей Александрович на обработку моих персональных данных (Имя, Номер телефона) с целью обратной связи и обсуждения услуг.</p>
              <p>Согласие действует до момента его отзыва. Отзыв осуществляется путем направления письма на start@deichmann-traffic.ru.</p>
              <p>Я подтверждаю, что ознакомлен(а) с Политикой обработки персональных данных.</p>
            </template>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.legal-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 80px 20px 40px;
  overflow-y: auto;
  background: rgba(10, 10, 10, 0.92);
  backdrop-filter: blur(8px);

  &__content {
    position: relative;
    width: 100%;
    max-width: 700px;
    padding: clamp(24px, 3vw, 40px);
    background: $color-graphite;
    border: 1px solid rgba(249, 115, 22, 0.25);
    border-radius: 16px;
    color: $color-light-gray;
  }

  &__close {
    position: absolute;
    top: 16px;
    right: 16px;
    background: transparent;
    border: none;
    color: $color-white;
    font-size: 24px;
    cursor: pointer;
  }

  &__title {
    font-size: clamp(20px, 2vw, 28px);
    color: $color-white;
    margin-bottom: 20px;
  }

  &__text {
    font-size: clamp(13px, 1vw, 15px);
    line-height: 1.6;
    
    p {
      margin-bottom: 12px;
    }
  }
}
</style>