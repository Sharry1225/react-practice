import React from "react";
import { useState } from "react";

function Index(){
    const [color, setColor] = useState("red");
    const chnageColor = () =>{
        setColor("Green");
    }
    const [model,setModel] = useState("1990");
    const [brand,setBrand] = useState("Ford");
    const [carcolor,setCarcolor] = useState("Black");

    const Model = () =>{
        setBrand("Audi");
    }
    const [showname,setShow] = useState("Satnam singh");
    const [display,setDisplay] = useState("Sahil sadwal");

      const Changename = (e) =>{
        setShow(e.target.value);
      }

      const Changing =() =>{
            setDisplay(setShow);
      }
      const movies = [
        { name: "Inception", year: 2010 },
        { name: "Interstellar", year: 2014 },
        { name: "Avengers: Endgame", year: 2019 },
        { name: "The Dark Knight", year: 2008 },
        { name: "Titanic", year: 1997 },
      ];
    return (
      <>
        <div>
          <h1>My Favorite color is {color}</h1>
          <button onClick={chnageColor}>My another color is</button>
        </div>

        <div>
          <h1>
            My fav car is <strong style={{ color: "red" }}>{brand}</strong> and
            it's color is {carcolor} and model {model}
          </h1>
          <button onClick={Model}>My Another car is</button>
        </div>
        <div>
          <input
            type="text"
            className="changeText"
            value={showname}
            onChange={Changename}
          ></input>
          <button onClick={Changing}>Chnage my name</button>
          
        </div>
        <div>
            <h1>Movies</h1>
            <ul>
                {movies.map((movie,index) => (
                    <l1 key={index}>{movie.name} - {movie.year}</l1>
                ))}
            </ul>
        </div>
      </>
    );
}

export default Index;