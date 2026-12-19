const BASE_URL = "https://myglodiplomeserver.onrender.com";

const request = async (path) => {
  const res = await fetch(`${BASE_URL}${path}`);

  if (!res.ok) throw new Error(`Ошибка ${res.status}: GET ${path}`);

  return res.json();
};

export const getServices = () => request("/services");
