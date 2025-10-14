import React from 'react';
import Cousin from "./Cousin";

const Uncle = () => {
    return (
      <div
        style={{
          border: "1px solid black",
          borderRadius: "15px",
          padding: "10px",
        }}
      >
        <h2>uncle</h2>
        <div
          style={{
            display: "flex",
            gap: "15px",
            borderRadius: "15px",
            padding: "10px",
          }}
        >
          <Cousin name="Mamshad"></Cousin>
          <Cousin name="Rubaiya"></Cousin>
        </div>
      </div>
    );
};

export default Uncle;