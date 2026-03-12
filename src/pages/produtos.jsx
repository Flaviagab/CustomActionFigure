
import ProdutoCard from "../componentes/ProdutoCard"

function produtos() {
    return (
        <main className="produtos">
            <h1>Nossos Produtos</h1>
       
            <p>Explore nossa coleção de action figures personalizadas! Temos uma variedade de personagens de filmes, séries, jogos e muito mais. Cada figura é feita sob medida para atender às suas preferências. Confira nossos produtos e encontre a figura perfeita para sua coleção!</p>
       <ProdutoCard
       nome="Action Figure Personalizada - Super-Herói"
       preco="R$ 199,99"
       descricao="Uma action figure incrível do super-herói que você ama!"
       qtdDisponivel="10"
        />
        </main>
    )
}
export default produtos;