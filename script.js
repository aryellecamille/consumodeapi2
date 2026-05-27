const botao = document.getElementById("btnCarregar");
const listaUsuarios = document.getElementById("listaUsuarios");
const mensagemErro = document.getElementById("mensagemErro");

async function carregarUsuarios() {

    listaUsuarios.innerHTML = "";

    mensagemErro.textContent = "";

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error(
                "Erro na requisição da API"
            );
        }

        const usuarios =
            await response.json();

        usuarios.forEach(usuario => {

            const item =
                document.createElement("li");

            item.classList.add("usuario");

            const nome =
                document.createElement("strong");

            nome.textContent =
                usuario.name;

            const email =
                document.createElement("span");

            email.textContent =
                `E-mail: ${usuario.email}`;

            item.appendChild(nome);
            item.appendChild(email);

            listaUsuarios.appendChild(item);
        });

    } catch (erro) {

        console.error(erro);

        mensagemErro.textContent =
            "Erro ao carregar os usuários, tente novamente mais tarde.";
    }
}

botao.addEventListener(
    "click",
    carregarUsuarios
);