
import { createContext, useContext, useState } from "react";

export const PedidoAtualContext = createContext(null);

export function PedidoAtualProvider({ children }) {

    const [itens, setItens] = useState([]);

    // Adicionar produto ao pedido
    function adicionarItem(produto) {

        setItens((listaAtual) => {

            const itemExistente = listaAtual.find(
                (item) => item.id === produto.id
            );

            if (itemExistente) {
                return listaAtual.map((item) =>
                    item.id === produto.id
                        ? { ...item, quantidade: item.quantidade + 1 }
                        : item
                );
            }

            return [...listaAtual, { ...produto, quantidade: 1 }];
        });
    }

    // Diminuir quantidade
    function diminuirQuantidade(id) {

        setItens((listaAtual) => {

            return listaAtual
                .map((item) =>
                    item.id === id
                        ? { ...item, quantidade: item.quantidade - 1 }
                        : item
                )
                .filter((item) => item.quantidade > 0);
        });
    }

    // Remover produto
    function removerItem(id) {
        setItens((listaAtual) =>
            listaAtual.filter((item) => item.id !== id)
        );
    }

    // Limpar pedido
    function limparPedido() {
        setItens([]);
    }

    // Calcular valor total
    const total = itens.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    return (
        <PedidoAtualContext.Provider
            value={{
                itens,
                adicionarItem,
                diminuirQuantidade,
                removerItem,
                limparPedido,
                total
            }}
        >
            {children}
        </PedidoAtualContext.Provider>
    );
}

// Hook para acessar o contexto
export function usePedidoAtual() {
    return useContext(PedidoAtualContext);
}
