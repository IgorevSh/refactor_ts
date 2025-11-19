import { ref } from "vue";
import { useUsers } from "@/composables/userList";
import { useUtils } from "@/composables/utils";
import type { User, UserEditForm } from "@/types/users";
const editingUserId = ref<number | null>(null);
const editForm = ref<UserEditForm>({
  name: "",
  email: "",
  role: "",
});
const usersList = useUsers();
const utils = useUtils();
export function useUserEdit() {
  const deleteUser = async (userId: number) => {
    if (!confirm("Вы уверены, что хотите удалить этого пользователя?")) {
      return;
    }
    try {
      // Симуляция API запроса
      await new Promise((resolve) => setTimeout(resolve, 300));
      usersList?.removeUser(userId);
      usersList?.removeUserFromSelected(userId);
    } catch (err) {
      if (err instanceof Error) {
        alert("Ошибка удаления: " + err.message);
      }
    }
  };
  const startEdit = (user: User) => {
    editingUserId.value = user.id;
    editForm.value = {
      name: user.name,
      email: user.email,
      role: user.role,
    };
  };
  const cancelEdit = () => {
    editingUserId.value = null;
    editForm.value = {
      name: "",
      email: "",
      role: "",
    };
  };
  const saveEdit = async (userId: number) => {
    utils.isSaving.value = true;
    try {
      // Симуляция API запроса
      await new Promise((resolve) => setTimeout(resolve, 500));
      usersList?.patchUser(userId, editForm.value);
      editingUserId.value = null;
      editForm.value = {
        name: "",
        email: "",
        role: "",
      };
    } catch (err) {
      if (err instanceof Error) {
        alert("Ошибка сохранения: " + err.message);
      }
    } finally {
      utils.isSaving.value = false;
    }
  };
  return {
    editForm,
    editingUserId,
    deleteUser,
    startEdit,
    cancelEdit,
    saveEdit,
  };
}
