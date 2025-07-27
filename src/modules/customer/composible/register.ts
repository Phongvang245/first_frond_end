import apiClient from "../../../common/configuation/axios.config";

export function useRegister() {
  const register = async (values: any) => {
    const response = await apiClient.post("/student", {
      email: values.email,
      password: values.password,
      name: values.username,
    });
    return response.data;
  };

  const adminUpdateProfile = async (values: any) => {
    const response = await apiClient.patch(`/students/${values.id}`, {
      name: values.username,
      surname: values.surname,
      birth_date: values.birth_date,
      gender: values.gender,
      email: values.email,
      address: values.address,
    });
    return response.data;
  };
   const adminUpdateStudent= async (values: any) => {
    const response = await apiClient.patch(`/students/${values.id}`, {
      name: values.name,
      surname: values.surname,
      birth_date: values.birth_date,
      gender: values.gender,
      email: values.email,
      address: values.address,
    });
    return response.data;
  };

 const adminDeleteCustomer = async (id: number) => {
  const response = await apiClient.delete(`/students/${id}`);
  return response.data;
};


  return {
    register,
    adminUpdateProfile,
    adminDeleteCustomer,
    adminUpdateStudent
  };
}
