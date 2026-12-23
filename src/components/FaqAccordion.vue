<template>
  <div>
    <div id="accordion-flush">
      <div v-for="(item, index) in items" :key="index">
        <h2 :id="`accordion-flush-heading-${index}`">
          <button
            type="button"
            class="flex items-center justify-between w-full py-5 font-medium text-left border-b border-gray-200 dark:border-gray-700 cursor-pointer"
            :class="
              openIndex === index
                ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white'
                : 'text-gray-500 dark:text-gray-400'
            "
            :aria-expanded="openIndex === index"
            :aria-controls="`accordion-flush-body-${index}`"
            @click="toggle(index)"
          >
            <span>{{ item.question }}</span>
            <svg
              class="w-6 h-6 shrink-0 transition-transform duration-200"
              :class="{ 'rotate-180': openIndex === index }"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clip-rule="evenodd"
              ></path>
            </svg>
          </button>
        </h2>
        <div
          v-show="openIndex === index"
          :id="`accordion-flush-body-${index}`"
          :aria-labelledby="`accordion-flush-heading-${index}`"
        >
          <div class="py-5 border-b border-gray-200 dark:border-gray-700">
            <p class="mb-2 text-gray-500 dark:text-gray-400">{{ item.answer }}</p>
            <p v-if="item.answer2" class="mb-2 text-gray-500 dark:text-gray-400">{{ item.answer2 }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { FaqItem } from '../data/faqs'

defineProps<{
  items: FaqItem[]
}>()

const openIndex = ref<number | null>(null)
const toggle = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}
</script>
