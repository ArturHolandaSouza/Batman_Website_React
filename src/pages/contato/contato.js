import React from "react";
import Header from "../../Components/header/header";
import './styles.css';
import Footer from "../../Components/footer/footer";
function Contato() {
    return (
        <>
            <Header/>
            <div id="banner"></div>
            <form action="index.html" className="comentarios">
                <div class="description">Para entrar em contato preencha os seguintes dados:</div>
                <label for="email" className="description">Email:</label>
                <input style={{display:"block"}} id="email" name="email" type="email" placeholder="Coloque um email válido" className="description"/>
            
                <label for="password" className="description">Senha:</label>
                <input style={{display:"block"}} id="password" type="password" name="password" className="description"/>
        
                <div className="description" >Sexo:</div>
                <label for="radio" className="description" style={{width:"auto;"}}>Masculino</label>
                <input style={{display:"block"}} id="radio" type="radio" name="sexo" value="masculino"/>
            
                <label for="radio" className="description" style={{width:"auto;"}}>Feminino</label>
                <input style={{display:"block"}} id="radio" type="radio" name="sexo" value="feminino"/>
            
                <label for="radio" className="description" style={{width:"auto;"}}>Outro</label>
                <input style={{display:"block"}} id="radio" type="radio" name="sexo" value="outro"/>
            
                <label for="date" className="description">Data:</label>
                <input style={{display:"block"}} id="date" type="date" name="date" class="description"/>
        
                <div className="description">Dia da Semana:</div>
                <select style={{display:"block"}} name="dia da semana" className="description">
                    <option value="Domingo">Domingo</option>
                    <option value="Segunda-feira">Segunda-feira</option>
                    <option value="Terça-feira">Terça-feira</option>
                    <option value="Quarta-feira">Quarta-feira</option>
                    <option value="Quinta-feira">Quinta-feira</option>
                    <option value="Sexta-feira">Sexta-feira</option>
                    <option value="Sábado">Sábado</option>
                </select>

                <div className="description">Mensagem:</div>
                <textarea style={{display:"block"}} name="mensagem" rows="10" className="description">
            
                </textarea>
            
                <button className="button">Enviar</button>
            </form>

            <Footer/>
        </>
    )

}

export default Contato;