const BASE_URL = "https://myglodiplomeserver.onrender.com";
const RESOURCE = "services";

const request = async (path, options = {}) => {
  const res = await fetch(`${BASE_URL}/${RESOURCE}${path}`, options);

  if (!res.ok)
    throw new Error(`Ошибка ${res.status}: ${options.method || "GET"} ${path}`);

  if (options.method === "DELETE") return true;

  return res.json();
};

export const getUsers = async () => {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error(`Ошибка ${res.status}: GET /users`);
  return res.json();
};

export const getServices = () => request("");

export const getService = (id) => request(`/${id}`);

export const createService = (payload) =>
  request("", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

export const updateService = (id, payload) =>
  request(`/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

export const deleteService = (id) => request(`/${id}`, { method: "DELETE" });
