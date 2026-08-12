import { apiClient } from "./client";

export const roleApi = {
  list: () => apiClient.get("/roles"),
  create: (name) => apiClient.post("/roles", { name }),
  getMenus: (roleId) => apiClient.get(`/roles/${roleId}/menus`),
  saveMenus: (roleId, menuIds) => apiClient.put(`/roles/${roleId}/menus`, { menuIds }),
};

export const menuApi = {
  getTree: () => apiClient.get("/menus"),
};
