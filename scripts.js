async function buscarEndereco(cep) {
    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if (dados.erro) {
            alert("CEP não encontrado!");
            return;
        }

        // Preenche os campos automaticamente
        document.getElementById("rua").value = dados.logradouro || "";
        document.getElementById("bairro").value = dados.bairro || "";
        document.getElementById("cidade").value = dados.localidade || "";
        document.getElementById("estado").value = dados.uf || "";

        salvarFormulario();
    } catch (erro) {
        alert("Erro ao buscar o endereço. Verifique o CEP.");
    }
}

function salvarFormulario() {
    const dados = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        cep: document.getElementById("cep").value,
        rua: document.getElementById("rua").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value
    };
    localStorage.setItem("formCadastro", JSON.stringify(dados));
}

function restaurarFormulario() {
    const dadosSalvos = localStorage.getItem("formCadastro");
    if (dadosSalvos) {
        const dados = JSON.parse(dadosSalvos);
        document.getElementById("nome").value = dados.nome || "";
        document.getElementById("email").value = dados.email || "";
        document.getElementById("cep").value = dados.cep || "";
        document.getElementById("rua").value = dados.rua || "";
        document.getElementById("bairro").value = dados.bairro || "";
        document.getElementById("cidade").value = dados.cidade || "";
        document.getElementById("estado").value = dados.estado || "";
    }
}

document.getElementById("cep").addEventListener("keyup", function () {
    const cep = this.value.replace(/\D/g, "");
    if (cep.length === 8) {
        buscarEndereco(cep);
    }
});

document.querySelectorAll("input").forEach(campo => {
    campo.addEventListener("input", salvarFormulario);
});

document.addEventListener("DOMContentLoaded", restaurarFormulario);

document.getElementById("formCadastro").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Dados salvos localmente com sucesso!");
});