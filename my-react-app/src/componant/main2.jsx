import React from "react";
import { useState } from "react";
import "./main2.css";



function Notes() {
  const [dataa, setDataa] = useState([
    { id: 1, note: "first task" },
    { id: 2, note: "second task" },
    { id: 3, note: "third task" },
  ]);

  const [newUser, setNewUser] = useState({
    id: 0,
    note: "",
  });

  const [editId, setEditId] = useState(null); 
  const [editNote, setEditNote] = useState("");

  
  const handleAddUser = (e) => {
    e.preventDefault();

    const userNum = {
      id: dataa.length + 1,
      note: newUser.note,
    };

    setDataa([...dataa, userNum]);
    setNewUser({ ...newUser, note: "" });
  };


  const handleDelet = (userId) => {
    setDataa((prev) => prev.filter((user) => user.id !== userId));
  };

 
  const handleEdit = (item) => {
    setEditId(item.id);
    setEditNote(item.note);
  };

 
  const handleSaveEdit = (id) => {
    setDataa((prev) =>
      prev.map((item) =>
   item.id === id ? { ...item, note: editNote } : item
      )
    );
    setEditId(null);
    setEditNote("");
  };

  return (
    <>
     <h1> WELCOME</h1>
      <form  onSubmit={handleAddUser } className="form1">
        <input className="in1"
          type="text"
          placeholder="write note"
          value={newUser.note}
          onChange={(e) => setNewUser({ ...newUser, note: e.target.value })}
        />
        <button  className="w1" type="submit">add task</button>
      </form>

    
      <ul className="a1">
        {dataa.map((item) => (
          <li key={item.id}>
            {editId === item.id ? (
              <>
                <input  className="in2"
                  type="text"
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                />
                <button className="w1" onClick={() => handleSaveEdit(item.id)}>save</button>
              </>
            ) : (
              <>
                {item.note}
                <button className="w1" onClick={() => handleEdit(item)}>edit</button>
                <button className="w1" onClick={() => handleDelet(item.id)}>delete</button>
              </>
            )}
          </li>
        ))}
      </ul>

   
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Task</th>
          </tr>
        </thead>
        <tbody>
          {dataa.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Notes;



