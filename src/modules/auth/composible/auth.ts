import apiClient from "../../../common/configuation/axios.config";

export function useAuth() {
  const login = async (email: string, password: string) => {
    const response = await apiClient.post("/login", {
      email: email,
      password: password,
    });
    if (response.status === 201) {
      localStorage.setItem("token", response.data.data.access_token);
    } else {
      console.error("Login failed:", response.data.message);
    }
  };
  const register = async (username: string, email: string, password: string) => {
    await apiClient.post('/register',{
      email,
      password,  
      name:username
    }).then((res)=>{
      console.log(res)
    })
    // await apiClient.post("/student", {
    //   username: "phet",
    //   email: "phe2t@gmail.com",
    //   password: "12345678",
    //   // username: username,
    //   // email: email,
    //   // password: password,
    // });
    // alert(username+email+password)
  };

  return {
    login,
    register
  };
}