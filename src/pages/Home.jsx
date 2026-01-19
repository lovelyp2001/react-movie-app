import React from "react";
import "./Home.css";
import bgImage from "../assets/bg.jpg";
import Dropdown from "../components/Dropdown";
import Cards from "../components/Cards";


// import { useState } from 'react'
// import axios from "axios";

function Home() {

  // const [result, SetResult]    = useState([]);

 
  //    axios.get("https://omdbapi.com/?apikey=4e9e8ed7&s=series&y=${year}").then((result) => {
  //     console.log(result.data.Search, "<=====")
  //     SetResult(result.data.Search)
    
  


  return (

    <>
      <div
        className="home-bg"
        style={{ backgroundImage: `url(${bgImage})` }}>
        <div className="home-content">
          <h1>Movies Released in 2024</h1>

          <div className="year-filter">
            <Dropdown />
          </div>
            <Cards data={{"year":2035}}/>
          </div>

        </div>
      
    </>
  );
}



export default Home;
