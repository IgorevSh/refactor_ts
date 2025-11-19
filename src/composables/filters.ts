import { computed, ref, watch } from "vue";
import type { UserRole, UserStatus, User } from "@/types/users";
const sortColumn = ref<keyof User>("id");
const sortDirection = ref<"asc" | "desc">("asc");
const currentPage = ref<number>(1);
const pageSize = ref<number>(25);
const searchQuery = ref<string>("");
const filterRole = ref<UserRole | "">("");
const filterStatus = ref<UserStatus | "">("");
const dateFrom = ref<string>("");
const dateTo = ref<string>("");
export function useFilters() {
  /* Логика сортировки */
  const sortBy = (column: keyof User) => {
    if (sortColumn.value === column) {
      sortDirection.value = sortDirection.value === "asc" ? "desc" : "asc";
    } else {
      sortColumn.value = column;
      sortDirection.value = "asc";
    }
  };
  /* Логика пагинации */
  const testPageSize = computed<number>(() => {
    return pageSize.value;
  });
  /* Логика фильтров */

  const clearDateFilter = () => {
    dateFrom.value = "";
    dateTo.value = "";
  };
  const clearAllFilters = () => {
    searchQuery.value =
      filterRole.value =
      filterStatus.value =
      dateFrom.value =
      dateTo.value =
        "";
  };
  watch(
    [searchQuery, filterRole, filterStatus, dateFrom, dateTo, pageSize],
    () => {
      currentPage.value = 1;
    }
  );
  return {
    searchQuery,
    filterRole,
    filterStatus,
    dateFrom,
    dateTo,
    currentPage,
    pageSize,
    testPageSize,
    sortColumn,
    sortDirection,
    sortBy,
    clearDateFilter,
    clearAllFilters,
  };
}
