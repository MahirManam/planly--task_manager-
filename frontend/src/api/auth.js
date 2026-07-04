import client from "./client";

// POST /user/register -> UserResponseSchema
export const registerUser = async ({ name, username, password, email }) => {
  const res = await client.post("/user/register", {
    name,
    username,
    password,
    email,
  });
  return res.data;
};

// POST /user/login -> { token }
export const loginUser = async ({ username, password }) => {
  const res = await client.post("/user/login", { username, password });
  return res.data;
};

// GET /user/is_auth -> UserResponseSchema (requires token)
export const fetchCurrentUser = async () => {
  const res = await client.get("/user/is_auth");
  return res.data;
};
