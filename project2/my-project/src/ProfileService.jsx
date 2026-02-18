// src/ProfileService.jsx
export const getProfile = async () => {
  const token = localStorage.getItem("access");
  if (!token) throw new Error("No token provided");


  try {
    const res = await fetch("http://127.0.0.1:8000/api/profile/", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      
      throw new Error(`Failed to fetch profile: ${res.status}`);
    }

    return res.json();
  } catch (err) {
    console.error("Error fetching profile:", err);
    throw err;
  }
};

export const updateProfile = async (data) => {
  const token = localStorage.getItem("access");
  if (!token) throw new Error("No token provided");


  const formData = new FormData();
  if (data.bio) formData.append("bio", data.bio);
  if (data.avatar) formData.append("avatar", data.avatar);

  try {
    const res = await fetch("http://127.0.0.1:8000/api/profile/", {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      throw new Error(`Failed to update profile: ${res.status}`);
    }

    return res.json();
  } catch (err) {
    console.error("Error updating profile:", err);
    throw err;
  }
};
