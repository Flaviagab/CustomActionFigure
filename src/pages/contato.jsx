import "./contato.css";
import { useState} from "react"; // Importa o hook useState para gerenciar o estado do formulário

function Contato() {
// criaando state para armazenar os valores do formulário
const [ nome, setNome] = useState("");
const [ email, setEmail] = useState("");
const [ mensagem, setMensagem] = useState("");
const [ envioSucesso, setEnvioSucesso] = useState(false); 

//criar uma função para lidar com o envio do formulário
function handleSubmit(event) {
  event.preventDefault(); // Evita o comportamento padrão de recarregar a página
  console.log("Nome enviado no forms: ", nome);
  console.log(" e-mail enviado: ", email);
  console.log(" Mensagem enviada: ", mensagem);
//enviando os dados do formulário para o console (pode ser substituído por uma chamada de API ou outra lógica de envio)

  //marcando com os campos serao enviados e limpa os campos dos formularios 
  setEnvioSucesso(true);
  setNome("");
  setEmail("");
  setMensagem("");
}



  return (
    <div className="contato">
      <div className="contato-container">
        <h1>Fale Conosco</h1>
        <p>
          Tem alguma dúvida ou quer falar com a gente? 
          Preencha o formulário abaixo ou envie um e-mail.
        </p>

        <form className="form-contato" onSubmit={handleSubmit}>
          <label htmlFor="nome">Nome:</label>
          <input
            id="nome" 
            type="text"
            placeholder="Digite seu nome completo"
            value={nome} // Vincula o valor do input ao estado nome
            onChange={(e) => setNome(e.target.value)} // Atualiza o estado nome quando o usuário digita
           
          />
          <label htmlFor="email">E-mail:</label>
          <input
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          
          />
          <label htmlFor="mensagem">Mensagem:</label>
          <textarea
            id="mensagem"
            placeholder="Digite sua mensagem..."
            rows="5"
            value={mensagem} 
            onChange={(e) => setMensagem(e.target.value)} 
          
          ></textarea>
          <button type="submit">Enviar Mensagem</button>
          {envioSucesso && <p className="sucesso">Mensagem enviada com sucesso!</p>}
         
          {envioSucesso && setTimeout(() => setEnvioSucesso(false), 3000)} {/* Limpa a mensagem de sucesso após 3 segundos */}
        </form>

        <div className="info-contato">
          <p>📧 Email: mayna.thayla@gmail.com</p>
          <p>📱 Telefone: (44) 99700-0553</p>
        </div>
      </div>
    </div>
  );
}

export default Contato;