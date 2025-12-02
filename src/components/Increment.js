import React, { useState } from 'react'

function Increment() {

    const [count, setCount] = useState(0);
    //let a = 0;

    const increment = () => {
        //a = a + 1;
        setCount(count + 1);
        //console.log(a);
    }
  return (
    <div>
        <h2>This is Increment Component</h2>
          <p>{`This is the incremented value:  ${count}`}</p>
        <div>
            <button onClick={increment}>Increment</button>
        </div>
    </div>
  )
}

export default Increment