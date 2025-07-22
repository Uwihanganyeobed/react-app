import React from "react";
import Welcome from "./Welcome";

export default function Hello() {
  const names = [];
  //props
  return (
    <div>
      {names.length == 0 ? (
        <p>No names available</p>
      ) : (
        names.map((name, index) => (
          <ul key={index}>
            <li>{name}</li>
          </ul>
        ))
      )}
    </div>
  );
}
