<template>
  <div class="table-wrapper">
    <table class="user-table">
      <thead>
        <tr>
          <th>
            <input
              type="checkbox"
              :checked="isAllSelected"
              @change="toggleSelectAll"
            />
          </th>
          <th
            v-for="column in columns"
            :key="`column-${column.name}`"
            @click="checkAndSort(column.name, column.sortable)"
            :class="{
              sortable: column.sortable,
              active: column.sortable && sortColumn === column.name,
            }"
          >
            {{ column.label }}
            <span v-if="column.sortable && sortColumn === column.name">
              {{ sortDirection === "asc" ? "↑" : "↓" }}
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="user in rows"
          :key="user.id"
          :class="{
            selected: isSelected(user.id),
            editing: editingUserId === user.id,
            inactive: user.status === 'inactive',
          }"
        >
          <td>
            <input
              type="checkbox"
              :checked="isSelected(user.id)"
              @change="toggleSelectUser(user.id)"
            />
          </td>
          <td>{{ user.id }}</td>
          <td>
            <div v-if="editingUserId === user.id">
              <input v-model="editForm.name" type="text" class="edit-input" />
            </div>
            <div v-else class="user-name-cell">
              <img
                :src="user.avatar || getDefaultAvatar(user.name)"
                :alt="user.name"
                class="avatar"
              />
              <span>{{ user.name }}</span>
            </div>
          </td>
          <td>
            <div v-if="editingUserId === user.id">
              <input v-model="editForm.email" type="email" class="edit-input" />
            </div>
            <div v-else>{{ user.email }}</div>
          </td>
          <td>
            <div v-if="editingUserId === user.id">
              <select v-model="editForm.role" class="edit-select">
                <option value="admin">Администратор</option>
                <option value="user">Пользователь</option>
                <option value="moderator">Модератор</option>
              </select>
            </div>
            <div v-else>
              <span :class="['role-badge', 'role-' + user.role]">
                {{ getRoleLabel(user.role) }}
              </span>
            </div>
          </td>
          <td>
            <span
              :class="[
                'status-badge',
                user.status === 'active' ? 'status-active' : 'status-inactive',
              ]"
              @click="toggleUserStatus(user.id)"
              :style="{ cursor: 'pointer' }"
            >
              {{ user.status === "active" ? "✓ Активен" : "✗ Неактивен" }}
            </span>
          </td>
          <td>{{ formatDate(user.registrationDate) }}</td>
          <td>
            <span :class="getActivityClass(user.lastActivity)">
              {{ formatRelativeTime(user.lastActivity) }}
            </span>
          </td>
          <td>
            <div class="action-buttons">
              <template
                v-for="(btn, i) in buttonActionsOptions"
                :key="`btn-action-${i}`"
              >
                <button
                  v-if="btn.visible(user.id)"
                  @click="btn.action(user)"
                  :class="`btn-icon ${btn.extraClass}`"
                  :title="btn.title"
                >
                  {{ btn.icon }}
                </button>
              </template>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Сообщение если нет данных -->
    <div v-if="rows.length === 0" class="no-data">
      <p>😔 Нет данных для отображения</p>
      <button @click="clearAllFilters" class="btn btn-primary">
        Сбросить фильтры
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { defineProps } from "vue";
import { useFilters } from "@/composables/filters";
import { useUtils } from "@/composables/utils";
import { useUserEdit } from "@/composables/userEdit";
import { useUsers } from "@/composables/userList";
import type { User, UserButtonActionsOptions } from "@/types/users";

defineProps(["columns", "rows"]);
const { sortBy, clearAllFilters, sortColumn, sortDirection } = useFilters();
const {
  formatDate,
  formatRelativeTime,
  getRoleLabel,
  getDefaultAvatar,
  getActivityClass,
} = useUtils();
const { startEdit, saveEdit, cancelEdit, editingUserId, editForm, deleteUser } =
  useUserEdit();
const {
  openUserDetails,
  selectedUsers,
  toggleUserStatus,
  toggleSelectUser,
  isAllSelected,
  toggleSelectAll,
} = useUsers();

const buttonActionsOptions: UserButtonActionsOptions = [
  {
    title: "Редактировать",
    icon: "✏️",
    action: (user) => {
      startEdit(user);
    },
    visible: (uid) => editingUserId.value !== uid,
  },
  {
    title: "Сохранить",
    icon: "✓",
    action: (user) => {
      saveEdit(user.id);
    },
    extraClass: "btn-success",
    visible: (uid) => editingUserId.value === uid,
  },
  {
    title: "Отмена",
    icon: "✗",
    action: cancelEdit,
    extraClass: "btn-cancel",
    visible: (uid) => editingUserId.value === uid,
  },
  {
    title: "Подробнее",
    icon: "👁️",
    action: (user) => {
      openUserDetails(user);
    },
    visible: (uid) => editingUserId !== uid,
  },
  {
    title: "Удалить",
    icon: "🗑️",
    action: (user) => {
      deleteUser(user.id);
    },
    extraClass: "btn-danger",
    visible: (uid) => editingUserId !== uid,
  },
];
const checkAndSort = (colName: keyof User, sortable: boolean) => {
  if (sortable) {
    sortBy(colName);
  }
};
const isSelected = function (uid: number) {
  return selectedUsers.value?.includes?.(uid);
};
</script>
<style scoped>
.table-wrapper {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.user-table {
  width: 100%;
  border-collapse: collapse;
}

.user-table thead {
  background: #f5f5f5;
  border-bottom: 2px solid #ddd;
}

.user-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #555;
  font-size: 14px;
}

.user-table th.sortable {
  cursor: pointer;
  user-select: none;
}

.user-table th.sortable:hover {
  background: #eeeeee;
}

.user-table th.active {
  color: #4caf50;
}

.user-table td {
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 14px;
}

.user-table tbody tr {
  transition: background 0.2s;
}

.user-table tbody tr:hover {
  background: #fafafa;
}

.user-table tbody tr.selected {
  background: #e8f5e9;
}

.user-table tbody tr.editing {
  background: #fff9c4;
}

.user-table tbody tr.inactive {
  opacity: 0.6;
}

.user-name-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.role-badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.role-admin {
  background: #ffebee;
  color: #c62828;
}

.role-user {
  background: #e3f2fd;
  color: #1565c0;
}

.role-moderator {
  background: #fff3e0;
  color: #e65100;
}

.status-badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-active {
  background: #e8f5e9;
  color: #2e7d32;
}

.status-inactive {
  background: #ffebee;
  color: #c62828;
}

.activity-recent {
  color: #2e7d32;
  font-weight: 500;
}

.activity-week {
  color: #1565c0;
}

.activity-month {
  color: #e65100;
}

.activity-old {
  color: #757575;
}

.action-buttons {
  display: flex;
  gap: 5px;
}

.edit-input,
.edit-select {
  padding: 6px 10px;
  border: 1px solid #4caf50;
  border-radius: 4px;
  width: 100%;
  font-size: 14px;
}

.no-data {
  padding: 60px 20px;
  text-align: center;
  color: #999;
}

.no-data p {
  font-size: 18px;
  margin-bottom: 20px;
}

.btn-icon {
  padding: 6px 10px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}
.btn-icon:hover {
  background: #f0f0f0;
  transform: scale(1.1);
}
.btn-icon.btn-success {
  background: #4caf50;
  color: white;
  border-color: #4caf50;
}
.btn-icon.btn-cancel {
  background: #ff9800;
  color: white;
  border-color: #ff9800;
}
.btn-icon.btn-danger {
  border-color: #f44336;
}
.btn-icon.btn-danger:hover {
  background: #f44336;
  color: white;
}
</style>
