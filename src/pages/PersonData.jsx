import { Link, useParams } from "react-router-dom";
import { data } from "../db/db";

const PersonData = () => {
  const { id } = useParams();

  const getPerson = data.find((person) => person.id === parseInt(id));

  return (
    <main className="container">
      {getPerson && (
        <h2>
          #{getPerson.id} {getPerson.name}
        </h2>
      )}

      {!getPerson && <h2>Sorry, we couldn't find the person you're looking for :(</h2>}

      <Link to="/people">
        <button className="btn error">Back to list</button>
      </Link>
    </main>
  );
};

export default PersonData;
