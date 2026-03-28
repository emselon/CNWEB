const API_URL = "http://localhost:5000/api/auth";

// 🔐 LOGIN
export const login = async (TenDangNhap: string, MatKhau: string) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      TenDangNhap,
      MatKhau,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login thất bại");
  }

  // lưu token
  localStorage.setItem("token", data.token);

  return data;
};

// 📝 REGISTER
export const register = async (userData: any) => {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Register thất bại");
  }

  return data;
};

// 🚪 LOGOUT
export const logout = () => {
  localStorage.removeItem("token");
};

// 📦 LẤY TOKEN
export const getToken = () => {
  return localStorage.getItem("token");
};