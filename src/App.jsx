import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Toolbar from "./components/Toolbar";

const App = () => {
  const [view, setView] = useState("list");

  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("name");
  const [query, setQuery] = useState("");

  return (
    <main className="container">
      <Header />
      <Toolbar
        view={view}
        onViewChange={setView}
        filter={filter}
        onFilterChange={setFilter}
        sort={sort}
        onSortChange={setSort}
        query={query}
        onQueryChange={setQuery}
      />
      <StudentList view={view} filter={filter} sort={sort} query={query} />
    </main>
  );
};

export default App;
