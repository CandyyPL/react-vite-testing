import { useSuspenseQuery } from "@tanstack/react-query";
import { getData } from "../api/api";

type User = {
  name: string;
  email: string;
};

const ApiData = () => {
  const { data, error } = useSuspenseQuery<User[]>({
    queryKey: ["dogs"],
    queryFn: getData,
  });

  if (error) {
    throw error;
  }

  return (
    <section>
      <h2 data-testid="user-name">{data[0].name}</h2>
      <p data-testid="user-email">{data[0].email}</p>
    </section>
  );
};

export default ApiData;
