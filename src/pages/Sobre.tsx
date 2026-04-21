import { Link } from "react-router-dom";

export function Sobre() {
    return (
        <div>
            <h1>Sobre este projeto</h1>
            <p>Aplicação de lista de tarefas desenvolvida com React e TypeScript...</p>
            <p>Tecnologias utilizadas: React, TypeScript, Zustand, MirageJS, Axios e React Router DOM.</p>
            <p>Projeto criado para fins de estudo e aprimoramento de habilidades.</p>
            <Link to="/">Voltar para Home</Link>
        </div>
    )
}