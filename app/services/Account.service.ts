const API_URL = "http://localhost:5000/api/taikhoan";

// =======================
// 🔐 LẤY TOKEN
// =======================
const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
};

// =======================
// ⚙️ HANDLE RESPONSE CHUẨN
// =======================
const handleResponse = async (res: Response) => {
  // ❌ chưa login / token hết hạn
  if (res.status === 401) {
    throw new Error("Bạn chưa đăng nhập hoặc token đã hết hạn");
  }

  // ✅ 204 = No Content (DELETE hay gặp)
  if (res.status === 204) {
    return { message: "Thành công" };
  }

  const contentType = res.headers.get("content-type");

  // ❗ Nếu không phải JSON → đọc text để debug
  if (!contentType || !contentType.includes("application/json")) {
    const text = await res.text();
    console.error("❌ Response không phải JSON:", text);
    throw new Error("Server trả về không phải JSON");
  }

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Có lỗi xảy ra");
  }

  return data;
};

// =======================
// 🧩 HEADER CHUNG
// =======================
const getHeaders = () => {
  const token = getToken();

  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// =======================
// 📥 GET ALL
// =======================
export const getAccount = async () => {
  const res = await fetch(API_URL, {
    headers: getHeaders(),
  });
  return handleResponse(res);
};

// =======================
// 📥 GET BY ID
// =======================
export const getAccountById = async (id: number) => {
  const res = await fetch(`${API_URL}/${id}`, {
    headers: getHeaders(),
  });
  return handleResponse(res);
};

// =======================
// ➕ CREATE
// =======================
export const createAccount = async (data: any) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

// =======================
// ✏️ UPDATE
// =======================
export const updateAccount = async (id: number, data: any) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

// =======================
// 🗑 DELETE
// =======================
export const deleteAccount = async (id: number) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  // ❗ nếu không có body
  if (res.status === 204) {
    return { message: "Xóa thành công" };
  }

  const text = await res.text();

  try {
    return JSON.parse(text);
  } catch {
    console.error("DELETE RESPONSE:", text);
    throw new Error("Server không trả JSON khi xóa");
  }
};