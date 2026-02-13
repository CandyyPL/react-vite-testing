import { useSuspenseQuery } from "@tanstack/react-query";
import { getData } from "../api/api";

export type User = {
  name: string;
  email: string;
};

const useFetchUser = (id: number) => {
  const { data, error } = useSuspenseQuery<User[]>({
    queryKey: ["dogs"],
    queryFn: getData,
  });

  const userData = data[id];

  return { userData, error };
};

export default useFetchUser;
