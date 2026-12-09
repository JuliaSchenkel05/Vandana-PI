
import { usePedidoAtual } from "../../contexts/PedidoAtualContext";

function Produto({ produto }) {

    const { adicionarItem } = usePedidoAtual();

    return (
        <div>
            <div>
                <h3>{produto.nome}</h3>

                <p>
                    R$ {produto.preco.toFixed(2)}
                </p>
            </div>

            <button onClick={() => adicionarItem(produto)}>
                Adicionar
            </button>
        </div>
    );
}

export default Produto;
