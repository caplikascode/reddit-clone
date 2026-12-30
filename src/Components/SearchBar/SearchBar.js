import React from "react";
import "./SearchBar.css";
import { useDispatch } from "react-redux";
import { filterFromSearch } from "../Slices/postsSlice/postsSlice";

export default function SearchBar() {
  const dispatch = useDispatch();

  const filterPosts = (e) => {
    dispatch(filterFromSearch(e.target.value));
  };

  return (
    <div className="search-bar">
      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Search for content!"
          onChange={filterPosts}
        />
      </form>
    </div>
  );
}