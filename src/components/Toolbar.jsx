import { FaListUl } from "react-icons/fa";
import { IoGridOutline } from "react-icons/io5";
import Button from "./button/Button";

const Toolbar = ({
  view,
  onViewChange,
  filter = "all",
  onFilterChange,
  sort = "name",
  onSortChange,
  query,
  onQueryChange,
}) => {
  return (
    <div className="toolbar">
      <div>
        <input
          type="text"
          placeholder="Search students..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>

      {/* FILTER */}
      <div>
        <label htmlFor="filter">Filter:</label>
        <select
          name="filter"
          id="filter"
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="all">All</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>
      </div>

      {/* SORT */}
      <div>
        <label htmlFor="sort">Sort by:</label>
        <select
          name="sort"
          id="sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="name">Name</option>
          <option value="grade">Grade</option>
        </select>
      </div>

      {/* VIEW */}
      <div>
        <Button
          variant={view === "grid" ? "primary" : "secondary"}
          additionalStyles={{
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
          }}
          onClick={() => onViewChange("grid")}
        >
          <IoGridOutline size={18} />
        </Button>
        <Button
          variant={view === "list" ? "primary" : "secondary"}
          additionalStyles={{
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
          }}
          onClick={() => onViewChange("list")}
        >
          <FaListUl size={18} />
        </Button>
      </div>
    </div>
  );
};

export default Toolbar;
