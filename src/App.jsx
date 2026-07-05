import React, { useState, useEffect } from "react";
import { ref, set, push, onValue } from "firebase/database";
import { db } from "./firebase";
import { CirclesWithBar } from "react-loader-spinner";

const App = () => {
const [input, setInput] = useState("");
const [loader, setLoader] = useState(false);
const [todo1, setTodo1] = useState([]);
const [update, setUpdate] = useState(false);
const [editInfo, setEditInfo] = useState("");
const handleInput = (e) => {
setInput(e.target.value);
};

const handleDelete = (id) => {
  set(ref(db, `todo1/${id}`), null);
};
const handleEdit = (id) => {
  // Implementation for edit functionality
  const item = todo1.find((todo) => todo.id === id);
  setEditInfo(item);
  setInput(item.name);
  setUpdate(true);


};
const handleUpdate = () => {
  setLoader(true);

set(ref(db, "todo1/"+editInfo.id), {
  name: input,
})
  .then(() => {
    setLoader(false);
    setInput("");
    setUpdate(false);
  })
  .catch((err) => {
    console.error(err);
    setLoader(false);
  });


}

const handleClick = () => {
if (input.trim() === "") return;


setLoader(true);

set(push(ref(db, "todo1/")), {
  name: input,
})
  .then(() => {
    setLoader(false);
    setInput("");
  })
  .catch((err) => {
    console.error(err);
    setLoader(false);
  });


};

useEffect(() => {
const starCountRef = ref(db, "todo1/");


const unsubscribe = onValue(starCountRef, (snapshot) => {
  const data = snapshot.val();
  console.log("Firebase Data:", data);

  if (data) {
    const arr = Object.keys(data).map((key) => ({
      id: key,
      ...data[key],
    }));
    setTodo1(arr);
  } else {
    setTodo1([]);
  }
});

return () => unsubscribe();


}, []);

return (
<div style={{ padding: "20px" }}> <h2>Todo App</h2>


  <input
    value={input}
    onChange={handleInput}
    type="text"
    placeholder="Enter todo"
  />

  {loader ? (
    <CirclesWithBar height="40" width="40" color="#4fa94d" visible={true} />
  ) : (
    update ? 
    <button onClick={handleUpdate}>Update Todo</button>
    :
    <button onClick={handleClick}>Add Todo</button>
  )}

  <hr />

  {todo1.length > 0 ? (
    <ul>
      {todo1.map((item) => (
        <li key={item.id}>{item.name}--<button onClick={() => handleEdit(item.id)}>Edit</button><button onClick={() => handleDelete(item.id)}>Delete</button></li>
      ))}
    </ul>
  ) : (
    <p>No data found</p>
  )}
</div>


);
};

export default App;
