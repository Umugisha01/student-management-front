import React from 'react'

function Buttons(props) {
return (
    <div style={{ margin: '10px' }}>
            <button 
                onClick={props.clickMe}
                style={{
                    padding: '10px 20px',
                    backgroundColor: '#19232cff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '16px'
                }}
            >
                {props.label}
            </button>
    </div>
)
}

export default Buttons