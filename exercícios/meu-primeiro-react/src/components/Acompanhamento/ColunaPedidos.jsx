import CardPedido from "./CardPedido";

function ColunaPedidos({ titulo, pedidos }) {
    return (
        <div className="coluna-pedido">
            <h3>{titulo}</h3>

            <p>{pedidos.length} pedido(s)</p>

            {pedidos.length === 0 ? (
                <p>Nenhum pedido nesta etapa.</p>
            ) : (
                pedidos.map((pedido) => (
                    <CardPedido
                        key={pedido.id}
                        pedido={pedido}
                    />
                ))
            )}
        </div>
    );
}

export default ColunaPedidos;