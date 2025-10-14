import React from 'react';
import Brother from "./Brother";
import Sister from "./Sister";
import MySelf from "./MySelf";

const Dad = () => {
    return (
      <div
        style={{
          
          border: "1px solid black",
          borderRadius: "15px",
          padding: "10px",
        }}
      >
        <h2>Dad</h2>
        <div
          style={{
            display: "flex",
            gap: "15px",

            borderRadius: "15px",
            padding: "10px",
          }}
            >
                <MySelf></MySelf>
                <Brother></Brother>
                <Sister></Sister>
        </div>
      </div>
    );
};

export default Dad;