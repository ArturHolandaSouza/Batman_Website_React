import React from "react";
import Header from "../../Components/header/header";
import './styles.css';
import Footer from "../../Components/footer/footer";
function Comentarios() {
    return (
        <>
            <Header/>
            <div id="banner"></div>
            s<div class="comentarios">
                <div class="description">"Stricking visuals all around!" Random News Post</div>
                <div class="description">"3 dimensional characters with emotional depth." Random News Times</div>
                <div class="description">"Batman as it should be!" Random Blog Reviews</div>
            </div>
            <Footer/>
        </>
    )

}

export default Comentarios;