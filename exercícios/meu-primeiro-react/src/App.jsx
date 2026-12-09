import Header from "./components/Header/Header";
import ResumoPedidos from "./components/ResumoPedidos/ResumoPedidos";
import Cardapio from "./components/Atendimento/Cardapio";
import NovoPedido from "./components/Atendimento/NovoPedido";
import AcompanhamentoPedidos from "./components/Acompanhamento/AcompanhamentoPedidos";
import "./App.css";

function App() {
    return (
        <>
            <Header />

            <main className="container">
                <div className="resumo-area">
                    <ResumoPedidos />
                </div>

                <div className="atendimento-grid">
                    <Cardapio />
                    <NovoPedido />
                </div>

                <div className="acompanhamento-area">
                    <AcompanhamentoPedidos />
                </div>
            </main>
        </>
    );
}

export default App;