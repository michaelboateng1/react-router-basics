import SinglePerson from "../components/SinglePerson";
import { useFetchData } from "../Hooks/useFetchData";

const PeopleList = () => {
  const { people, isLoading, isError, errorMsg } = useFetchData();

  if (isLoading) {
    return (
      <main className="container">
        <h2>Loading...</h2>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="container">
        <h2>{errorMsg}</h2>
      </main>
    );
  }

  return (
    <main className="container">
      <ul>
        {people.map((person) => (
          <SinglePerson person={person} key={person.id} />
        ))}
      </ul>
    </main>
  );
};

export default PeopleList;
