import useFetchUser from "../hooks/useFetchUser";

const USER_ID = 0;

const ApiData = () => {
  const { userData: data, error } = useFetchUser(USER_ID);

  if (error) {
    throw error;
  }

  return (
    <section>
      <h2 data-testid="user-name">{data.name}</h2>
      <p data-testid="user-email">{data.email}</p>
    </section>
  );
};

export default ApiData;
