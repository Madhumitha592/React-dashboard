import React from "react"
import Counter from "./components/Counter"
import RandomNumber from "./components/RandomNumber"
import "./App.css"
function App(){
    return(
        <section className="container">
            <header className="header">
                <h1>React Utitlity Dashboard</h1>
                <p>A collection of interactive utilities built with React state and event handling.</p>
            </header>
           
         <div className="items">
            <Counter/>
            <RandomNumber/>
           </div>
        </section>
    )
}
export default App