<template>
  <div class="pagination">
    <div class="pagination-info">
      Показано {{ paginationStart }} - {{ paginationEnd }} из {{ totalRows }}
    </div>
    <div class="pagination-controls">
      <button
        @click="goToPage(1)"
        :disabled="currentPage === 1"
        class="btn-page"
      >
        ⏮️
      </button>
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        class="btn-page"
      >
        ◀️
      </button>

      <button
        v-for="page in visiblePages"
        :key="page"
        @click="goToPage(page)"
        :class="['btn-page', { active: currentPage === page }]"
      >
        {{ page }}
      </button>

      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        class="btn-page"
      >
        ▶️
      </button>
      <button
        @click="goToPage(totalPages)"
        :disabled="currentPage === totalPages"
        class="btn-page"
      >
        ⏭️
      </button>
    </div>
    <div class="page-size-selector">
      <label>На странице:</label>
      <select v-model="pageSize" @change="handlePageSizeChange">
        <option
          v-for="opt in paginationOptions"
          :key="`option-val-${opt}`"
          :value="opt"
        >
          {{ opt }}
        </option>
      </select>
    </div>
  </div>
</template>
<script setup lang="ts">
import { defineEmits, defineProps, defineModel, computed } from "vue";
const emits = defineEmits(["goToPage", "pageSizeChanged"]);
const props = defineProps({
  totalRows: {
    type: Number,
    default: 0,
    required: true,
  },
});
const paginationOptions: number[] = [10, 25, 50, 100];
const currentPage = defineModel({ type: Number, default: 0 });
const pageSize = defineModel("pageSize", { type: Number, default: 25 });
const totalPages = computed<number>(() => {
  return Math.ceil(props.totalRows / pageSize.value);
});
const visiblePages = computed<(string | number)[]>(() => {
  const pages: (string | number)[] = [];
  const total: number = totalPages.value;
  const current: number = currentPage.value;

  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) {
        pages.push(i);
      }
      pages.push("...");
      pages.push(total);
    } else if (current >= total - 3) {
      pages.push(1);
      pages.push("...");
      for (let i = total - 4; i <= total; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      pages.push("...");
      for (let i = current - 1; i <= current + 1; i++) {
        pages.push(i);
      }
      pages.push("...");
      pages.push(total);
    }
  }

  return pages;
});
const paginationStart = computed<number>(() => {
  return (currentPage.value - 1) * pageSize.value + 1;
});
const paginationEnd = computed<number>(() => {
  const end = currentPage.value * pageSize.value;
  return end > props.totalRows ? props.totalRows : end;
});

const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    window.scrollTo({ top: 0, behavior: "smooth" });
    emits("goToPage", page);
  }
};
const handlePageSizeChange = () => {
  currentPage.value = 1;
  emits("pageSizeChanged", pageSize.value);
};
</script>
<style scoped>
.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding: 15px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.pagination-info {
  color: #666;
  font-size: 14px;
}

.pagination-controls {
  display: flex;
  gap: 5px;
}

.page-size-selector {
  display: flex;
  align-items: center;
  gap: 10px;
}

.page-size-selector label {
  color: #666;
  font-size: 14px;
}

.page-size-selector select {
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-page {
  padding: 6px 12px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  min-width: 36px;
  transition: all 0.2s;
}

.btn-page:hover:not(:disabled) {
  background: #f0f0f0;
}

.btn-page:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-page.active {
  background: #4caf50;
  color: white;
  border-color: #4caf50;
}
</style>
