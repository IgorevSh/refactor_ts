<template>
  <div class="table-header">
    <div class="header-left">
      <h2>{{ title }}</h2>
      <span class="total-count">{{ sortedUsers.length }} записей</span>
    </div>

    <div class="header-right">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Поиск по имени, email..."
        class="search-input"
        @input="handleSearch"
      />

      <select v-model="filterRole" class="role-filter">
        <option
          v-for="role in mappedRolesOptions"
          :key="`key-${role.value}`"
          :value="role.value"
        >
          {{ role.label }}
        </option>
      </select>

      <button @click="addUser" class="btn btn-primary" :disabled="isLoading">
        + Добавить пользователя
      </button>

      <button
        @click="exportToCSV"
        class="btn btn-secondary"
        :disabled="isLoading || selectedUsers.length === 0"
      >
        📥 Экспорт
      </button>

      <button
        v-if="selectedUsers.length > 0"
        @click="handleDelete"
        class="btn btn-danger"
      >
        🗑️ Удалить выбранные ({{ selectedUsers.length }})
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { defineProps, computed } from "vue";
import { useFilters } from "@/composables/filters";
import { useUsers } from "@/composables/userList";
import { useUserCreate } from "@/composables/userCreate";
import { useUtils } from "@/composables/utils";
import type { UserOptions } from "@/types/users";

const { rolesOptions } = useUtils();
const { searchQuery, filterRole } = useFilters();
const { selectedUsers, sortedUsers, deleteSelectedUsers, exportToCSV } =
  useUsers();
const { addNewUser } = useUserCreate();
defineProps({
  title: {
    type: String,
    default: "Список",
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});
const mappedRolesOptions = computed<UserOptions[]>(() => {
  return [{ label: "Все роли", value: "" }, ...rolesOptions];
});

const handleSearch = async () => {
  //emits("search");
};
const addUser = async () => {
  //emits("add-user");
  await addNewUser();
};
const handleDelete = async () => {
  //emits("delete-user");
  await deleteSelectedUsers();
};
</script>

<style scoped>
.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.header-left h2 {
  margin: 0;
  font-size: 24px;
  color: #333;
}

.total-count {
  color: #666;
  font-size: 14px;
}

.header-right {
  display: flex;
  gap: 10px;
  align-items: center;
}

.search-input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 250px;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
  border-color: #4caf50;
}

.role-filter {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}
</style>
