import "./contato.css";

function Contato() {
  return (
    <div className="contato">
      <div className="contato-container">
        <h1>Fale Conosco</h1>
        <p>
          Tem alguma dúvida ou quer falar com a gente? 
          Preencha o formulário abaixo ou envie um e-mail.
        </p>

        <form className="form-contato">
          <input type="text" placeholder="Seu nome" required />
          <input type="email" placeholder="Seu e-mail" required />
          <textarea placeholder="Digite sua mensagem..." rows="5" required></textarea>
          <button type="submit">Enviar Mensagem</button>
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