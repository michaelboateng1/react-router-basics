import { Link, useParams } from "react-router-dom";

import { useFetchData } from "../Hooks/useFetchData";
import { useEffect, useState } from "react";

const PersonData = () => {
  const { id } = useParams();

  const [person, setPerson] = useState({});
  const [isEmpty, setIsEmpty] = useState(false);

  const { people, isLoading } = useFetchData();

  useEffect(() => {
    if (people.length) {
      const getPerson = people.find((person) => parseInt(person.id) === parseInt(id));
      !getPerson ? setIsEmpty(!isEmpty) : setPerson(getPerson);
    }
  }, [isLoading]);

  return (
    <main className="container">
      <div className="cover">
        {isLoading ? (
          <h2>Loading...</h2>
        ) : (
          person?.name && (
            <h2>
              #{person.id} {person.name}
            </h2>
          )
        )}

        {isEmpty && <h2>Sorry, we couldn't find the one you're looking for :(</h2>}
      </div>

      <Link to="/people">
        <button className="btn error">Back to list</button>
      </Link>
    </main>
  );
};

export default PersonData;
