import Search from './Search/Search'
import './App.css'

function App() {

  const items = ["Ewedu", "Fish", "Coconut", "Cocoyam", "Pasta", "Amala"]
  return (
    <>
      <h2>Search</h2>
      <Search items={items}/>
    </>
  )
}

export default App
