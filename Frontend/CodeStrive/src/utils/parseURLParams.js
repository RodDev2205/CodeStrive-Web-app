export const getUserFromURL = () => {
  const params = new URLSearchParams(window.location.search);
  return {
    user_id: params.get("user_id"),
    name: params.get("name"),
    role: params.get("role")
  };
};