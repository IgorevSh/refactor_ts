<template>
  <ModalWindow title="Добавить нового пользователя" v-model="modalWindow">
    <template v-slot:default>
      <div class="form-group">
        <label>Имя*</label>
        <input
          v-model="newUser.name"
          type="text"
          :class="{ error: newUserErrors.name }"
          @input="validateNewUserName"
        />
        <span v-if="newUserErrors.name" class="error-text">
          {{ newUserErrors.name }}
        </span>
      </div>

      <div class="form-group">
        <label>Email*</label>
        <input
          v-model="newUser.email"
          type="email"
          :class="{ error: newUserErrors.email }"
          @input="validateNewUserEmail"
        />
        <span v-if="newUserErrors.email" class="error-text">
          {{ newUserErrors.email }}
        </span>
      </div>

      <div class="form-group">
        <label>Роль*</label>
        <select v-model="newUser.role">
          <option
            v-for="role in rolesOptions"
            :key="`option-${role.value}`"
            :value="role.value"
          >
            {{ role.label }}
          </option>
        </select>
      </div>

      <div class="form-group">
        <label>
          <input v-model="newUser.sendWelcomeEmail" type="checkbox" />
          Отправить приветственное письмо
        </label>
      </div>
    </template>
    <template v-slot:footer>
      <button @click="closeAddUserModal" class="btn btn-secondary">
        Отмена
      </button>
      <button
        @click="addNewUser"
        class="btn btn-primary"
        :disabled="!isNewUserValid || isSaving"
      >
        {{ isSaving ? "Сохранение..." : "Добавить" }}
      </button>
    </template>
  </ModalWindow>
</template>
<script setup lang="ts">
import { defineModel } from "vue";
import ModalWindow from "@/components/ModalWindow.vue";
import { useUserEdit } from "@/composables/userEdit.ts";
import { useUtils } from "@/composables/utils.ts";
import { useUserCreate } from "@/composables/userCreate.ts";
const {
  isNewUserValid,
  addNewUser,
  newUser,
  newUserErrors,
  validateNewUserEmail,
  closeAddUserModal,
  validateNewUserName,
} = useUserCreate();
const { isSaving } = useUserEdit();
const { rolesOptions } = useUtils();
const modalWindow = defineModel({ type: Boolean, default: false });
</script>

<style scoped>
.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
}

.form-group input[type="text"],
.form-group input[type="email"],
.form-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.form-group input.error {
  border-color: #f44336;
}

.error-text {
  color: #f44336;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}
</style>
