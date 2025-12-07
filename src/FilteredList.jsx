import React, { Component } from "react";
import List from "./List";
import Dropdown from "react-bootstrap/Dropdown";

class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: "",
      filter: "All"
    };
  }

  matchesSearch = (item) => {
    return item.name.toLowerCase().includes(this.state.search.toLowerCase());
  };

  matchesFilter = (item) => {
    if (this.state.filter === "All") return true;
    return item.type === this.state.filter;
  };

  setSearch = (event) => {
    this.setState({ search: event.target.value });
  };

  setFilter = (filterType) => {
    this.setState({ filter: filterType });
  };

  filterItems = () => {
    return this.props.items
      .filter(this.matchesSearch)
      .filter(this.matchesFilter);
  };

  render() {
    return (
      <div className="filtered-area">
        <h2>Filtered Produce List</h2>

        <input
          type="text"
          placeholder="Search..."
          onChange={this.setSearch}
          className="searchBar"
        />

        <Dropdown>
          <Dropdown.Toggle variant="primary" id="dropdown-basic">
            Filter: {this.state.filter}
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item onClick={() => this.setFilter("All")}>All</Dropdown.Item>
            <Dropdown.Item onClick={() => this.setFilter("Fruit")}>Fruit</Dropdown.Item>
            <Dropdown.Item onClick={() => this.setFilter("Vegetable")}>Vegetable</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

        <List items={this.filterItems()} />
      </div>
    );
  }
}

export default FilteredList;