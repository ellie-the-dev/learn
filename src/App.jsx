import Search from './Search/Search'
import './App.css'

function App() {

  const fruits = ["Apple", "Banana", "Cucumber", "Guava", "Papaya"]
  return (
    <>
      <div className="search-box">
        <h2>Search Items</h2>
        <Search fruits = {fruits}/>
      </div>
    </>
  )
}

export default App
