import { useEffect, useState } from "react";


const Search = ({fruits}) => {
    const [query, setQuery] = useState("")
    const handleInp = (e) =>{
        setQuery(e.target.value)
    }

    const filteredItems = fruits.filter(fruit => fruit.toLowerCase().includes(query.toLowerCase()))
    return ( 
        <div className="search-bar">
            <input type="text" placeholder="Search" value={query} onChange={handleInp}/>
            {query}
            <button>Search</button>
            {filteredItems.map((fruits) => (
                <li>{fruits}</li>
            ))}
        </div>
     );
}
 
export default Search;