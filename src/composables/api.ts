import { ref } from "vue";
const userApi = ref<string>("");
export function useApi() {
  //process.env.BASE_URL или config
  const baseUrl = "http://test.ru";

  const setUserApi = (route: string) => {
    userApi.value = baseUrl + route;
  };
  const requestUser = async (
    url = "",
    method: "GET" | "POST" | "DELETE" | "PUT",
    options: {
      body?: any;
      headers?: HeadersInit;
      timeout?: number;
    }
  ) => {
    const endpoint = userApi.value + url;
    const result = await fetch(endpoint, { method, ...options });
    return result.json();
  };
  return {
    requestUser,
    setUserApi,
  };
}
