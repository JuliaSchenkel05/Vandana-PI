
import Produto from "./Produto";

function ListaProdutos({ produtos }) {

    return (
        <div>
            {produtos.map((produto) => (
                <Produto
                    key={produto.id}
                    produto={produto}
                />
            ))}
        </div>
    );
}

export default ListaProdutos;
