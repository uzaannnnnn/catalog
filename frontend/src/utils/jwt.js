// Ambil token dari sessionStorage
export const getToken = () => sessionStorage.getItem("token");

// Ambil user dari token
export const getUser = () => {
  const token = getToken();
  if (!token) return null;
  try {
    return JSON.parse(atob(token));
  } catch {
    return null;
  }
};

// Logout
export const logout = () => {
  sessionStorage.removeItem("token");
};
