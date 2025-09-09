import {useState} from 'react'
const Search = ({items}) => {
    const [query, setQuery] = useState("")
    const handleInput = (e) =>{
        setQuery(e.target.value)
    }

    const filteredItems = items.filter((item)=>item.toLowerCase().includes(query.toLowerCase()))
    return ( 
        <div className="search">
            <input type="text" value={query} onChange={handleInput}/>
            <button>Search</button>
            {query}
            <ul>
                {
                filteredItems.map((item, index) => (
                    <li key={index}>{item}</li>
                ))
            }
            </ul>
        </div>
     );
}  
 
export default Search;