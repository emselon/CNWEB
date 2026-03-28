const API_URL = "http://localhost:5000/api/restaurant";

// ✅ Hàm xử lý response chung
const handleResponse = async (res: Response) => {
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Có lỗi xảy ra");
  }

  return data;
};

// ✅ Lấy tất cả nhà hàng   
export const getRestaurants = async () => {
  const res = await fetch(API_URL);
  return handleResponse(res);
};

// ✅ Lấy theo ID
export const getRestaurantById = async (id: number) => {
  const res = await fetch(`${API_URL}/${id}`);
  return handleResponse(res);
};

// ✅ Thêm nhà hàng
export const createRestaurant = async (data: any) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

// ✅ Cập nhật nhà hàng
export const updateRestaurant = async (id: number, data: any) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

// ✅ Xóa nhà hàng
export const deleteRestaurant = async (id: number) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return handleResponse(res);
};