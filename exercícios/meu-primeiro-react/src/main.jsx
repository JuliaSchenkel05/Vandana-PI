
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { PedidosProvider } from './contexts/PedidosContext'
import { PedidoAtualProvider } from './contexts/PedidoAtualContext'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <PedidosProvider>
            <PedidoAtualProvider>
                <App />
            </PedidoAtualProvider>
        </PedidosProvider>
    </StrictMode>,
)
