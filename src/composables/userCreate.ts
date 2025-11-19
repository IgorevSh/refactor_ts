import { ref } from "vue";
import { useUsers } from "@/composables/userList";
import { useUtils } from "@/composables/utils";
import type { NewUserType, NewUserErrorType, User } from "@/types/users";
const newUser = ref<NewUserType>({
  name: "",
  email: "",
  role: "user",
  sendWelcomeEmail: true,
});
const newUserErrors = ref<NewUserErrorType>({
  name: "",
  email: "",
});
const showAddUserModal = ref<boolean>(false);
const userList = useUsers();
const utils = useUtils();
export function useUserCreate() {
  const validateNewUserName = () => {
    if (newUser.value.name.trim().length === 0) {
      newUserErrors.value.name = "Имя обязательно для заполнения";
    } else if (newUser.value.name.trim().length < 3) {
      newUserErrors.value.name = "Имя должно содержать минимум 3 символа";
    } else {
      newUserErrors.value.name = "";
    }
  };
  const validateNewUserEmail = () => {
    if (newUser.value.email.trim().length === 0) {
      newUserErrors.value.email = "Email обязателен для заполнения";
    } else if (!utils.validateEmail(newUser.value.email)) {
      newUserErrors.value.email = "Некорректный формат email";
    } else if (
      userList.usersList.value.some((u) => u?.email === newUser.value.email)
    ) {
      newUserErrors.value.email = "Пользователь с таким email уже существует";
    } else {
      newUserErrors.value.email = "";
    }
  };
  const isNewUserValid = (): boolean => {
    return (
      newUser.value.name.trim().length > 0 &&
      newUser.value.email.trim().length > 0 &&
      utils.validateEmail(newUser.value.email) &&
      !newUserErrors.value.name &&
      !newUserErrors.value.email
    );
  };
  const addNewUser = async () => {
    validateNewUserName();
    validateNewUserEmail();
    if (!isNewUserValid) {
      return;
    }
    utils.isSaving.value = true;
    try {
      // Симуляция API запроса
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newUserValue: User = {
        id: Math.max(...userList.usersList.value.map((u) => u.id)) + 1,
        name: newUser.value.name,
        email: newUser.value.email,
        role: newUser.value.role,
        status: "active",
        registrationDate: new Date().toISOString(),
        lastActivity: new Date().toISOString(),
        avatar: null,
        loginCount: 0,
        postsCount: 0,
        commentsCount: 0,
      };
      userList.appendUser(newUserValue);
      closeAddUserModal();
    } catch (err) {
      if (err instanceof Error) {
        alert("Ошибка создания пользователя: " + err.message);
      }
    } finally {
      utils.isSaving.value = false;
    }
  };
  const closeAddUserModal = () => {
    showAddUserModal.value = false;
  };
  return {
    newUser,
    newUserErrors,
    showAddUserModal,
    isNewUserValid,
    validateNewUserName,
    validateNewUserEmail,
    addNewUser,
    closeAddUserModal,
  };
}
