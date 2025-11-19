import { useFilters } from "@/composables/filters";
import { useUtils } from "@/composables/utils";
import { useUserEdit } from "@/composables/userEdit";
import { useUsers } from "@/composables/userList";
import { useUserCreate } from "@/composables/userCreate";
import { useApi } from "@/composables/api";
/*
Если вдруг необходимо много зависимостей логики в одном месте
(для теста буду использовать напрямую)
*/
export function useGlobals() {
  const api = useApi();
  const filters = useFilters();
  const utils = useUtils();
  const userList = useUsers();
  const userCreate = useUserCreate();
  const userEdit = useUserEdit();
  return {
    api,
    filters,
    utils,
    userList,
    userCreate,
    userEdit,
  };
}
