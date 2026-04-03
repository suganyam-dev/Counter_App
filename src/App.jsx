import React, {useState} from 'react'

const App = () => {

  const[count, setCount]  = useState(0);
  const increment = () => {setCount(count + 1)};
  const decrement = () => { if(count > 0 ){setCount(count - 1)}};
  const reset = () => {setCount(0)};
  return (
    <div>
      <div className="container">
        
        <div className="time_container">
          <h3>Likes : {count} </h3>
        </div>

        <div className="btn_container">
          <button onClick={increment}> Like</button>
          <button onClick ={decrement}> Dislike</button>
          <button onClick={reset}>Reset</button>
        </div>


      </div>
    </div>
  )
}
export default App;
