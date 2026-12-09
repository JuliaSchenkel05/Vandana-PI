import { usePedidos } from "../../contexts/PedidosContext";

function CardPedido({ pedido }) {
    const { atualizarStatus } = usePedidos();

    return (
        <div>
            <h4>Pedido #{pedido.id}</h4>

            <h5>Produtos:</h5>

            {pedido.itens.map((item) => (
                <p key={item.id}>
                    {item.nome} - Quantidade: {item.quantidade}
                </p>
            ))}

            <p>Status: {pedido.status}</p>

            <select
                value={pedido.status}
                onChange={(e) =>
                    atualizarStatus(pedido.id, e.target.value)
                }
            >
                <option value="Aguardando preparo">
                    Aguardando preparo
                </option>

                <option value="Em preparo">
                    Em preparo
                </option>

                <option value="Pronto">
                    Pronto para entrega
                </option>
            </select>
        </div>
    );
}

export default CardPedido;