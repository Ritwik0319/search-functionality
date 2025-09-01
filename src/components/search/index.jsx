import { useState } from "react"
import "./index.css"

function Search({ data }) {
  const [value, setvalue] = useState("");
  const [newlist, setlist] = useState(data);
  const handleChange = e => setvalue(e.target.value);

  const handledel = (id) => {
    let delList = newlist.filter(item => item.id !== id);
    setlist(delList);
  }
  const filtreddata = newlist.filter(item => item.name.toLowerCase().includes(value));
  return (
    <div className="search-container">
      <h1 className="heading">Employee Data</h1>
      <input type="search" onChange={handleChange} className="search-input" placeholder="Search by name..." value={value} />
      <ul className="results-list">
        {filtreddata.length < 1 ?
          <li className="no-results">No data found</li> :
          filtreddata.map(item => (
            <li key={item.id} className="result-item">
              <h1 className="item-name">{item.name}</h1>
              <p className="item-detail item-age">Age: {item.age}</p>
              <p className="item-detail item-role">Role: {item.role}</p>
              <button onClick={() => { handledel(item.id) }} className="delete-button">Delete</button>
            </li>
          ))
        }
      </ul>
    </div>
  )
}
export { Search }