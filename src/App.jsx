import { Route, Switch } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PeopleList from "./pages/PeopleList";
import PersonData from "./pages/PersonData";
import NotFound from "./pages/NotFound";

// Components
import NavBar from "./components/NavBar";

function App() {
  return (
    <>
      <header>
        <NavBar />
      </header>
      <Switch>
        <Route exact path="/">
          <Home />
        </Route>
        <Route path="/about">
          <About />
        </Route>
        <Route path="/contact">
          <Contact />
        </Route>
        <Route path="/people">
          <PeopleList />
        </Route>
        <Route path="/person/:id" children={<PersonData />} />
        <Route path="*">
          <NotFound />
        </Route>
      </Switch>
    </>
  );
}

export default App;
