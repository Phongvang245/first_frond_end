// src/modules/course/composible/CourseCategoryComposible.ts

import apiClient from "../../../common/configuation/axios.config";

export function CourseCategoryComposible() {
  const fetchAll = async () => {
    const response = await apiClient.get("/course/categories", {
      params: {
        page: 1,
        limit: 10,
        search: "",
      },
    });
    return response.data.data; // Adjust if your API structure is different
  };

  const updateItem = async (value: { id: number; name: string }) => {
    const response = await apiClient.put(`/course/update-category/${value.id}`, {
      name: value.name,
    });
    return response.data;
  };

  const deleteCatagory = async (id: number) => {
    const response = await apiClient.delete(`/course/delete-category/${id}`);
    return response.data;
  };

  return {
    fetchAll,
    deleteCatagory,
    updateItem,
  };
}
