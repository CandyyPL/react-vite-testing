import { useFetchUser } from "../hooks/useFetchUser";

const USER_ID = 1;

const ApiData = () => {
  const { data, isPending: isLoading, error } = useFetchUser(USER_ID);

  if (error) {
    throw error;
  }

  return (
    <section>
      {isLoading ? (
        <>
          <p data-testid="loader">Loading...</p>
        </>
      ) : (
        <>
          <h2 data-testid="user-name">{data?.name}</h2>
          <p data-testid="user-email">{data?.email}</p>
        </>
      )}
    </section>
  );
};

export default ApiData;
