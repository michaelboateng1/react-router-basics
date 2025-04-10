import { data } from "../db/db";
import { useState, useEffect } from "react";

import SinglePerson from "../components/SinglePerson";

const PeopleList = () => {
  const [people, setPeople] = useState([]);

  useEffect(() => {
    setPeople(data);
  }, []);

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
