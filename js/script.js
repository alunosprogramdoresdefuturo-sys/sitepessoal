const dicas = [
    "Pratique a gratidão diariamente.",
    "Durma pelo menos 8 horas por noite.",
    "Faça pausas durante os estudos.",
    "Beba bastante água.",
    "Pratique exercícios físicos regularmente.",
    "Converse com pessoas de confiança.",
    "Reserve um momento para relaxar.",
    "Evite excesso de redes sociais."
];

function novaDica(){

    const textoDica =
        document.getElementById("textoDica");

    if(textoDica){

        const indice =
            Math.floor(Math.random() * dicas.length);

        textoDica.innerText =
            dicas[indice];
    }
}

document.addEventListener("DOMContentLoaded", () => {

    const botaoDark =
        document.getElementById("darkModeBtn");

    if(botaoDark){

        botaoDark.addEventListener("click", () => {

            document.body.classList.toggle("dark-mode");

        });
    }

    const formulario =
        document.getElementById("formContato");

    if(formulario){

        formulario.addEventListener("submit", (e) => {

            e.preventDefault();

            const nome =
                document.getElementById("nome").value;

            const email =
                document.getElementById("email").value;

            const mensagem =
                document.getElementById("mensagem").value;

            if(
                nome === "" ||
                email === "" ||
                mensagem === ""
            ){
                alert(
                    "Preencha todos os campos."
                );
                return;
            }

            alert(
                "Mensagem enviada com sucesso!"
            );

            formulario.reset();

        });
    }

});