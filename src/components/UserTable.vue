<template>
  <div class="user-table-container">
    <!-- Хедер с действиями -->
    <TableHeader :title="title"></TableHeader>

    <!-- Фильтры -->
    <TableFilter></TableFilter>

    <!-- Загрузка -->
    <CustomLoader v-if="isLoading" />

    <!-- Ошибка -->
    <div v-if="error" class="error-message">
      <span>❌ {{ error }}</span>
      <button @click="retryLoad" class="btn-retry">Повторить</button>
    </div>

    <!-- Таблица -->
    <TableBody
      v-if="!isLoading && !error"
      :columns="columns"
      :rows="paginatedUsers"
    ></TableBody>

    <!-- Пагинация -->
    <TablePagination
      v-model="currentPage"
      :total-rows="sortedUsers.length"
      v-model:page-size="pageSize"
      v-if="!isLoading"
    ></TablePagination>

    <!-- Модальное окно добавления пользователя -->
    <UserAddModal v-model="showAddUserModal"></UserAddModal>

    <!-- Модальное окно деталей пользователя -->
    <UserDetailModal v-model="showDetailsModal"></UserDetailModal>
  </div>
</template>

<script setup lang="ts">
import TablePagination from "@/components/user/table/TablePagination.vue";
import CustomLoader from "@/components/CustomLoader.vue";
import UserAddModal from "@/components/user/modals/UserAddModal.vue";
import TableHeader from "@/components/user/table/TableHeader.vue";
import TableFilter from "@/components/user/table/TableFilter.vue";
import TableBody from "@/components/user/table/TableBody.vue";
import UserDetailModal from "@/components/user/modals/UserDetailModal.vue";
import { defineProps, onMounted, onBeforeMount } from "vue";
import { useApi } from "@/composables/api";
import { useUsers } from "@/composables/userList";
import { useUserCreate } from "@/composables/userCreate";
import { useFilters } from "@/composables/filters";
import { useUtils } from "@/composables/utils";
import type { UserColumns } from "@/types/users";

const props = defineProps({
  title: { type: String, default: "Управление пользователями" },
  initialPageSize: { type: Number, default: 25 },
  apiEndpoint: { type: String, default: "/api/users" },
});

const { setUserApi } = useApi();
const { loadUsers, showDetailsModal, paginatedUsers, sortedUsers } = useUsers();
const { showAddUserModal } = useUserCreate();
const { pageSize, currentPage } = useFilters();
const { error, isLoading } = useUtils();
const columns: UserColumns = [
  { name: "id", label: "ID", sortable: true },
  { name: "name", label: "Имя", sortable: true },
  { name: "email", label: "Email", sortable: true },
  { name: "role", label: "Role" },
  { name: "status", label: "Статус" },
  { name: "registrationDate", label: "Дата регистрации", sortable: true },
  { name: "lastActivity", label: "Последняя активность" },
  { name: "actions", label: "Действия" },
];

const retryLoad = async () => {
  await loadUsers();
};
onBeforeMount(() => {
  setUserApi(props.apiEndpoint);
  pageSize.value = props.initialPageSize;
});

onMounted(() => {
  loadUsers();
});
</script>

<style scoped>
.user-table-container {
  padding: 20px;
  background: #f5f5f5;
  min-height: 100vh;
}

.error-message {
  background: #ffebee;
  color: #c62828;
  padding: 20px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
</style>
