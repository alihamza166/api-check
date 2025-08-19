import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>User List</h2>
      {listOfUser.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {listOfUser.map((user) => (
            <li key={user.id} style={{ margin: "10px 0" }}>
              <strong>{user.name}</strong> ({user.email})
              <br />
              <small>{user.address.city}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
