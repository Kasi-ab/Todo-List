import React from 'react';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="search-bar-wrapper">
      <input
        className="search-bar"
        type="text"
        placeholder="Search here..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <SearchRoundedIcon className="search-icon" fontSize="small" />
    </div>
  );
};

export default SearchBar;
