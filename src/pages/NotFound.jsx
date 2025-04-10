import { Link } from "react-router-dom";
const NotFound = () => {
  return (
    <main className="container">
      <h2>Error: 404</h2>
      <Link to="/">
        <button className="btn error">Go To Home</button>
      </Link>
    </main>
  );
};

export default NotFound;
