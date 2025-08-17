import React from "react";
import "./App.css";
import SidePage from "./component/SidePage";
import Nav from "./component/Nav";
import MainPage from "./component/MainPage";

function App() {
  return (
    <>
      <div className="font-Raleway text-white bg-blackBg flex justify-center ">
        <Nav />
        <div className="containerBox flex gap-16  max-lg:flex-col">
          <div className="flex justify-center w-1/3 max-lg:w-full">
            <SidePage />
          </div>

          <div className="w-2/3 max-lg:w-full ">
            <MainPage />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
