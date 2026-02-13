import axios from "axios";

export const getData = async (id: number) => {
  const res = await axios.get(
    `https://jsonplaceholder.typicode.com/users/${id}`,
  );

  return res.data;
};
