import ProdutosCard from "./produtoCard.css";
import produtos from "../pages/produtos";
function ProdutoCard(props){
    
    return(
        <div>
            <h2>{props.nome}</h2>
            <p>Preço: {props.preco}</p>
            <p>Descrição: {props.descricao}</p>
            <p>Quantidade Disponível: {props.qtdDisponivel}</p>
            <button>Ver Detalhes do Produto</button>
        </div>
    ) 
}

export default ProdutoCard;