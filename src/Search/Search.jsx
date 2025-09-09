const Search = ({query, setQuery}) => {
    return ( 
        <div className="search">
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}/>
            <button>Search</button>
            {query}
        </div>
     );
}
 
export default Search;