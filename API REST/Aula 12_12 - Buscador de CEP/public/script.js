const API = "https://brasilapi.com.br/api";

async function buscar(url) {
    const resposta = await fetch(url);

    if(!resposta.ok){
        const erro = await resposta.json().catch(() => ({}));
        throw new Error (erro.message || `Erro ${resposta.status}`);
    }

    return resposta.json();
}

function mostrarErro(elemento, mensagem){
    elemento.innerHTML = "";
    const div = document.createElement("div");
    div.className = "erro";
    div.textContent = mensagem;
    elemento.appendChild(div)
}

const formCep = document.getElementById("form-cep");
const inputCep = document.getElementById("input-cep");
const resultadoCep = document.getElementById("resultado-cep");

formCep.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const cep = inputCep.value.replace(/\D/g, ""); 
    resultadoCep.textContent = "Vai dar certo, to procurando aqui...";

    try {
        const dados = await buscar(`${API}/cep/v1/${cep}`);

        resultadoCep.innerHTML = `
        <dl>
            <dt>Rua</dt><dd>${dados.street || "-"}</dd>
            <dt>Bairro</dt><dd>${dados.neighborhood || "-"}</dd>
            <dt>Cidade</dt><dd>${dados.city} - ${dados.state}</dd>
            <dt>Codigo IBGE</dt><dd>Cidade: ${dados.ibge.city} - Estado: ${dados.ibge.state}</dd>
        </dl>
        `;
    } catch (error) {
        mostrarErro(resultadoCep, erro.message);
    }
});
