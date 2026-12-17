const API_URL = "http://localhost:5080/api/auth";

export async function registerUser(email, password) {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.errors
        ? Object.values(data.errors).flat().join(" ")
        : "Registration failed",
    );
  }

  return data;
}

export async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/login?useCookies=false`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.title || "Invalid email or password");
  }

  localStorage.setItem("accessToken", data.accessToken);

  return data;
}

export function logoutUser() {
  localStorage.removeItem("accessToken");
}
