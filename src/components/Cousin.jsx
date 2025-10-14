import React from 'react';

const Cousin = ({name}) => {
    return (
      <div
        style={{
          border: "1px solid black",
          borderRadius: "15px",
          padding: "10px",
        }}
        >
            <h2>Cousin</h2>
        <p>{name}</p>
      </div>
    );
};

export default Cousin;