import { useState } from "react"
import data from "./data"

export default function App() {
  const [selected, setSelected] = useState(null)
  const [enableMultiSelection, setEnableMultiSelection] = useState(false)
  const [multiple, setMultiple] = useState([])

  function handleSingleSelection(getCurrentId) {
    setSelected(getCurrentId === selected ? null : getCurrentId)
  }

  function handleMultiSelction(currentId) {
    setMultiple(prev => prev.includes(currentId) 
    ? prev.filter(item => item !== currentId) 
    : [...prev, currentId])
  }
  
  return (
    <div>
      <button onClick={() => setEnableMultiSelection(!enableMultiSelection)}>Enable Multi Selection</button>
      <div>
        {data && data.length > 0 ?
        (data.map((dataItem) => (
          <div>
            <div onClick={enableMultiSelection ? () => handleMultiSelction(dataItem.id) : () => handleSingleSelection(dataItem.id)}>
              <h3>{dataItem.question}</h3>
              <span>+</span>
            </div>
            {selected === dataItem.id || multiple.includes(dataItem.id) ?
            (
              <div>{dataItem.answer}</div>
            ) : null}
          </div>
        ))): (
          <div>No data found</div>
        )}
      </div>
    </div>
  )
}