import React, {useState} from "react";

function Addition() {

  let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  let sum = array
    .map((value) => value * 2)
    .reduce((accumulator, currentValue) => accumulator + currentValue, 0);


   
  return (
    <div>
      <h2>This is Addition Component</h2>
      <div>
        <h3>The total sum</h3>
        <div>The sum is {sum}</div>
        <div>
          <ul>
            {/* displaying the values using map and conditional rendering */}
            {array.map((number, index) => (
              <li key={index}>
                {number % 2 === 0 ? `${number} is even` : `${number} is odd`}
              </li>
            ))}
          </ul>
        </div>
        <div>
            <button>Add</button>
        </div>
      </div>
    </div>
  );
}

export default Addition;
