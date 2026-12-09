import { usePedidos } from "../../contexts/PedidosContext";
import ColunaPedidos from "./ColunaPedidos";

function AcompanhamentoPedidos() {
    const { pedidos } = usePedidos();

    const aguardando = pedidos.filter(
        (pedido) => pedido.status === "Aguardando preparo"
    );

    const emPreparo = pedidos.filter(
        (pedido) => pedido.status === "Em preparo"
    );

    const prontos = pedidos.filter(
        (pedido) => pedido.status === "Pronto"
    );

    return (
        <section className="acompanhamento">
            <h2>Acompanhamento dos pedidos</h2>

            <div>
                <ColunaPedidos
                    titulo="Aguardando preparo"
                    pedidos={aguardando}
                />

                <ColunaPedidos
                    titulo="Em preparo"
                    pedidos={emPreparo}
                />

                <ColunaPedidos
                    titulo="Prontos para entrega"
                    pedidos={prontos}
                />
            </div>
        </section>
    );
}

export default AcompanhamentoPedidos;