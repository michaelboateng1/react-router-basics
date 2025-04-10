import { Link } from "react-router-dom";
const SinglePerson = ({ person }) => {
  return (
    <li>
      <span>{person.name}</span>

      <Link to={`/person/${person.id}`}>
        <button type="button" className="btn">
          Learn More
        </button>
      </Link>
    </li>
  );
};

export default SinglePerson;
