import { jwtDecode } from "jwt-decode";

export const getToken = () => {
    const local =  localStorage.getItem("token") 
    const session = sessionStorage.getItem("token");
    return local || session;
}

export const getUserFromToken = () => {
  const token = getToken();

  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
};