import { useState } from 'react'

function App() {
  const [color, setcolor] = useState('#000000')
  const ColorPreviewer = (event)=> {    
    const colorInput = event.target.value;
    setcolor(colorInput)
  }
  return (
    <>
      <div className='main-container'>
        <div className='card'>
          <h1 className='main-heading'>Color Previewer</h1>
          <input type="color" className='color-input' onChange={ColorPreviewer} value={color}/>
          <div className='color-previewer' style={{backgroundColor: color}} />
          <p className='color-code'>{color}</p>
        </div>
      </div>
    </>
  )
}

export default App
