import { useQuery } from "@tanstack/react-query";
import { getData } from "../api/api";

export type User = {
  name: string;
  email: string;
};

export const useFetchUser = (id: number) => {
  const { data, isPending, error } = useQuery<User>({
    queryKey: ["dogs"],
    queryFn: () => getData(id),
  });

  return { data, isPending, error };
};
