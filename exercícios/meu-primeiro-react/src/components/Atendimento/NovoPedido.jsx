import { usePedidoAtual } from "../../contexts/PedidoAtualContext";
import { usePedidos } from "../../contexts/PedidosContext";

function NovoPedido() {
    const {
        itens,
        diminuirQuantidade,
        adicionarItem,
        removerItem,
        limparPedido,
        total
    } = usePedidoAtual();

    const { adicionarPedido } = usePedidos();

    function enviarPedido() {
        if (itens.length === 0) {
            return;
        }

        adicionarPedido(itens);
        limparPedido();
    }

    return (
        <section className="painel">
            <h2>Novo pedido</h2>

            {itens.length === 0 ? (
                <p>Nenhum produto adicionado.</p>
            ) : (
                itens.map((item) => (
                    <div key={item.id}>
                        <h3>{item.nome}</h3>
                        <p>Preço: R$ {item.preco.toFixed(2)}</p>
                        <p>Quantidade: {item.quantidade}</p>

                        <p>
                            Subtotal: R$ {(item.preco * item.quantidade).toFixed(2)}
                        </p>

                        <button onClick={() => diminuirQuantidade(item.id)}>
                            -
                        </button>

                        <button onClick={() => adicionarItem(item)}>
                            +
                        </button>

                        <button onClick={() => removerItem(item.id)}>
                            Remover
                        </button>
                    </div>
                ))
            )}

            <h3>Total: R$ {total.toFixed(2)}</h3>

            <button
                onClick={enviarPedido}
                disabled={itens.length === 0}
            >
                Enviar para a cozinha
            </button>
        </section>
    );
}

export default NovoPedido;