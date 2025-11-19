import type { User } from "../types";

export const getUser = async (): Promise<User> => {
  const response = await fetch("/api/user");
  if (!response.ok) throw new Error("Failed to fetch user");
  return response.json();
};

export const updateUser = async (
  userId: string,
  data: Partial<User>
): Promise<User> => {
  const response = await fetch(`/api/user/${userId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to update user");
  return response.json();
};
