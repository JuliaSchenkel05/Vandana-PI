
import { usePedidos } from "../../contexts/PedidosContext";

function ResumoPedidos() {

    const { pedidos } = usePedidos();

    const aguardando = pedidos.filter(
        (pedido) => pedido.status === "Aguardando preparo"
    ).length;

    const emPreparo = pedidos.filter(
        (pedido) => pedido.status === "Em preparo"
    ).length;

    const prontos = pedidos.filter(
        (pedido) => pedido.status === "Pronto"
    ).length;

    return (
        <section className="resumo">
    <h2>Resumo dos pedidos</h2>

    <div className="resumo-cards">
                <div>
                    <h3>{aguardando}</h3>
                    <p>Aguardando preparo</p>
                </div>

                <div>
                    <h3>{emPreparo}</h3>
                    <p>Em preparo</p>
                </div>

                <div>
                    <h3>{prontos}</h3>
                    <p>Prontos para entrega</p>
                </div>
            </div>
        </section>
    );
}

export default ResumoPedidos;
