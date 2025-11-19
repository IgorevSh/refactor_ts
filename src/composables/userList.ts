import { ref, computed } from "vue";
import { useFilters } from "@/composables/filters";
import { useUtils } from "@/composables/utils";
import type { User, UserEditForm, UserRole, UserStatus } from "@/types/users";
const users = ref<User[]>([]);
const selectedUsers = ref<number[]>([]);
const selectedUser = ref<User | null>(null);
const showDetailsModal = ref<boolean>(false);
const filter = useFilters();
const utils = useUtils();
export function useUsers() {
  const usersList = computed<User[]>(() => {
    return users.value;
  });
  const filteredAndSearchedUsers = computed<User[]>(() => {
    return users.value.filter((user) => {
      if (filter?.filterRole.value && user.role !== filter?.filterRole.value) {
        return false;
      }

      if (
        filter?.filterStatus.value &&
        user?.status !== filter?.filterStatus.value
      ) {
        return false;
      }

      if (filter?.dateFrom.value) {
        const fromDate = new Date(filter?.dateFrom.value);
        const userDate = new Date(user.registrationDate);
        if (userDate < fromDate) return false;
      }

      if (filter?.dateTo.value) {
        const toDate = new Date(filter?.dateTo.value);
        toDate.setHours(23, 59, 59, 999);
        const userDate = new Date(user.registrationDate);
        if (userDate > toDate) return false;
      }
      if (filter?.searchQuery.value.trim()) {
        const query = filter.searchQuery.value.toLowerCase().trim();
        const searchFields = [user.name, user.email, user.id.toString()];
        return searchFields.some((field) =>
          field.toLowerCase().includes(query)
        );
      }

      return true;
    });
  });
  const sortedUsers = computed<User[]>(() => {
    return [...filteredAndSearchedUsers.value].sort((a, b) => {
      let aVal = a[filter?.sortColumn.value];
      let bVal = b[filter?.sortColumn.value];
      if (!aVal || !bVal) {
        return 0;
      }
      if (
        filter?.sortColumn.value === "registrationDate" ||
        filter?.sortColumn.value === "lastActivity"
      ) {
        aVal = new Date(aVal as number).getTime();
        bVal = new Date(bVal as number).getTime();
      } else if (typeof aVal === "string") {
        aVal = String(aVal).toLowerCase();
        bVal = String(bVal).toLowerCase();
      }
      if (aVal < bVal) {
        return filter?.sortDirection.value === "asc" ? -1 : 1;
      }
      if (aVal > bVal) {
        return filter?.sortDirection.value === "asc" ? 1 : -1;
      }
      return 0;
    });
  });
  const paginatedUsers = computed<User[]>(() => {
    const start = (filter?.currentPage.value - 1) * filter?.testPageSize.value;
    const end = start + filter?.testPageSize.value;
    return sortedUsers.value.slice(start, end);
  });
  const isAllSelected = computed<boolean>(() => {
    return (
      paginatedUsers.value.length > 0 &&
      paginatedUsers.value.every((user) =>
        selectedUsers.value.includes(user.id)
      )
    );
  });

  const openUserDetails = (user: User) => {
    selectedUser.value = user;
    showDetailsModal.value = true;
  };
  const closeDetailsModal = () => {
    showDetailsModal.value = false;
    selectedUser.value = null;
  };

  const removeUser = (userId: number) => {
    const index = users.value.findIndex((u) => u.id === userId);
    if (index !== -1) {
      users.value.splice(index, 1);
    }
  };
  const removeUserFromSelected = (userId: number) => {
    const selectedIndex = selectedUsers.value.indexOf(userId);
    if (selectedIndex > -1) {
      selectedUsers.value.splice(selectedIndex, 1);
    }
  };
  const appendUser = (newUser: User) => {
    users.value.unshift(newUser);
  };
  const patchUser = (userId: number, editUser: UserEditForm) => {
    const userIndex = users.value.findIndex((u: User) => u.id === userId);
    if (userIndex !== -1) {
      users.value[userIndex] = {
        ...users.value[userIndex],
        ...editUser,
      };
    }
  };
  const deleteSelectedUsers = async () => {
    if (
      !confirm(
        `Вы уверены, что хотите удалить ${selectedUsers.value.length} пользователей?`
      )
    ) {
      return;
    }
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      users.value = users.value.filter(
        (user) => !selectedUsers.value?.includes(user.id)
      );
      selectedUsers.value = [];
    } catch (err) {
      if (err instanceof Error) {
        alert("Ошибка удаления: " + err.message);
      }
    }
  };
  const toggleSelectUser = (userId: number) => {
    const index = selectedUsers.value.indexOf(userId);
    if (index > -1) {
      selectedUsers.value.splice(index, 1);
    } else {
      selectedUsers.value.push(userId);
    }
  };
  const toggleSelectAll = () => {
    if (isAllSelected.value) {
      paginatedUsers.value.forEach((user) => {
        const index = selectedUsers.value.indexOf(user.id);
        if (index > -1) {
          selectedUsers.value.splice(index, 1);
        }
      });
    } else {
      paginatedUsers.value.forEach((user) => {
        if (!selectedUsers.value.includes(user.id)) {
          selectedUsers.value.push(user.id);
        }
      });
    }
  };
  const toggleUserStatus = (userId: number) => {
    try {
      const user = users.value.find((u) => u.id === userId);
      if (user) {
        user.status = user.status === "active" ? "inactive" : "active";
      }
    } catch (err) {
      if (err instanceof Error) {
        alert("Ошибка изменения статуса: " + err?.message);
      }
    }
  };
  const generateMockUsers = async (count = 100): Promise<User[]> => {
    const roles: UserRole[] = ["admin", "user", "moderator"];
    const statuses: UserStatus[] = ["active", "inactive"];
    const names = [
      "Иван Петров",
      "Мария Сидорова",
      "Алексей Иванов",
      "Елена Кузнецова",
      "Дмитрий Смирнов",
      "Ольга Попова",
      "Сергей Васильев",
      "Анна Соколова",
      "Николай Михайлов",
      "Татьяна Новикова",
    ];

    const users: User[] = [];
    for (let i = 1; i <= count; i++) {
      const name = names[Math.floor(Math.random() * names.length)] + " " + i;
      const registrationDate = new Date(
        2020,
        Math.floor(Math.random() * 12),
        Math.floor(Math.random() * 28)
      );
      const lastActivity = new Date(
        Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000)
      );

      users.push({
        id: i,
        name: name,
        email: `user${i}@example.com`,
        role: roles[Math.floor(Math.random() * roles.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        registrationDate: registrationDate.toISOString(),
        lastActivity: lastActivity.toISOString(),
        avatar: null,
        loginCount: Math.floor(Math.random() * 500),
        postsCount: Math.floor(Math.random() * 100),
        commentsCount: Math.floor(Math.random() * 300),
      });
    }
    return users;
  };
  const loadUsers = async () => {
    utils.isLoading.value = true;
    utils.error.value = null;

    try {
      // Симуляция API запроса
      await new Promise((resolve) => setTimeout(resolve, 1000));
      users.value = await generateMockUsers(100);
    } catch (err) {
      if (err instanceof Error) {
        utils.error.value = "Ошибка загрузки данных: " + err.message;
      }
    } finally {
      utils.isLoading.value = false;
    }
  };

  const exportToCSV = () => {
    const usersToExport =
      selectedUsers.value.length > 0
        ? users.value.filter((u) => selectedUsers.value.includes(u.id))
        : sortedUsers.value;

    const headers = [
      "ID",
      "Имя",
      "Email",
      "Роль",
      "Статус",
      "Дата регистрации",
    ];
    const rows = usersToExport.map((user) => [
      user.id,
      user.name,
      user.email,
      utils.getRoleLabel(user.role),
      user.status === "active" ? "Активен" : "Неактивен",
      utils.formatDate(user.registrationDate),
    ]);

    let csv = headers.join(",") + "\n";
    rows.forEach((row) => {
      csv += row.map((cell) => `"${cell}"`).join(",") + "\n";
    });

    const blob = new Blob(["\ufeff" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `users_export_${new Date().getTime()}.csv`;
    link.click();
  };
  return {
    usersList,
    selectedUser,
    selectedUsers,
    sortedUsers,
    filteredAndSearchedUsers,
    paginatedUsers,
    showDetailsModal,
    isAllSelected,
    closeDetailsModal,
    openUserDetails,
    exportToCSV,
    loadUsers,
    deleteSelectedUsers,
    toggleSelectUser,
    toggleUserStatus,
    toggleSelectAll,
    removeUserFromSelected,
    removeUser,
    patchUser,
    appendUser,
  };
}
