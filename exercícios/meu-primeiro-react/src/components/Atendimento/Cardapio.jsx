import ListaProdutos from "./ListaProdutos";

const produtos = [
    { id: 1, nome: "Hambúrguer", preco: 28.00 },
    { id: 2, nome: "Batata frita", preco: 18.00 },
    { id: 3, nome: "Pizza", preco: 45.00 },
    { id: 4, nome: "Refrigerante", preco: 7.00 },
    { id: 5, nome: "Suco natural", preco: 9.00 }
];

function Cardapio() {
    return (
        <section className="painel">
            <h2>Cardápio</h2>

            <ListaProdutos produtos={produtos} />
        </section>
    );
}

export default Cardapio;