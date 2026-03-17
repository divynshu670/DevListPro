export const fetchUsersApi = async (page: number) => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`
  );

  if (!res.ok) throw new Error('Network error');

  return res.json();
};