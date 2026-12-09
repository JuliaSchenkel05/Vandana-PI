
import { createContext, useContext, useState } from "react";

export const PedidosContext = createContext(null);

export function PedidosProvider({ children }) {

    const [pedidos, setPedidos] = useState([]);

function adicionarPedido(itens) {

    const novoPedido = {
        id: Date.now(),
        itens: itens.map((item) => ({ ...item })),
        status: "Aguardando preparo"
    };

    setPedidos((listaAtual) => [
        ...listaAtual,
        novoPedido
    ]);
}

function atualizarStatus(id, novoStatus) {

    setPedidos((listaAtual) =>
        listaAtual.map((pedido) =>
            pedido.id === id
                ? { ...pedido, status: novoStatus }
                : pedido
        )
    );
}


    return (
        <PedidosContext.Provider
        value={{
        pedidos,
        adicionarPedido,
        atualizarStatus
}}
        >
            {children}
        </PedidosContext.Provider>
    );
}

export function usePedidos() {
    return useContext(PedidosContext);
}
