import React, { useState, useEffect } from "react";
import "./Nav.css";
import { Link } from "react-router-dom";

function Nav() {
 const [theme,setTheme]=useState(()=>{ 
  return localStorage.getItem("theme")||"light";});

  useEffect(()=>{
     document.body.style.backgroundColor= theme === "light" ? "#ffffff" : "#b1a8a8"; 
     document.body.style.color=theme === "light" ? "#000000" : "#ffffff"; 
     localStorage.setItem("theme",theme); },[theme]);

      const handleSwitch = ()=>{ 
        setTheme ((current) => (current === "light" ?"dark":"light")); };

  return (
    <div className="menu">
      <ul>
        <li>
          <h2>YOUR Task</h2>
        </li>

        <li>
          <Link to="/"> Home</Link>
        </li>

        <li>
          <Link to="/task"> Task</Link>
        </li>
        <li>
          <Link to="/add"> Add Task</Link>
        </li>

        <li>
          <Link to="/login"> Login</Link>
        </li>

        <li>
          <Link to="/logout"> Logout</Link>
        </li>

        <li>
          <button onClick={handleSwitch}>
            THEME {theme}
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Nav;
