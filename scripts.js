// $ é um apelido pra bibloteca Jquery
// Agora você a intrução é: "Quando o documento estiver pronto"

$(document).ready(function(){

    $("#submeter").click(function(){
        
        // Uma variavel que vai capturar o valor digitado no campo lá do formulario
        let CEP = $ (".form-control").val();

        // teste se o valor de cep está sendo capturado
        // console.log(CEP);


        // Agora vem a requisição ajax, dentro dela vão 3 argumentos (url, metodo e o que fazer se der certo)
        $.ajax({
                // url é um parametro aqui pra ajax identificar o endereço da API
                // NÃO PODE USAR OUTRAS ASPAS - Só funciona com essas "Template String" que é pra concatenar com a variavel
                url: `https://viacep.com.br/ws/${CEP}/json/`,

                // Agora tem que definir qual o tipo da requisição, nesse caso é o GET (pegar/buscar/ler um valor)
                method: "GET", // Lembrando que esses são os argumentos do ajax, tem que ser separados por virgulas

                // Agora, aqui mesmo dentro do ajax, tem que criar uma função pra capturar o resultado/resposta da API. Pra isso usa o Sussecs
                success: function(dados){

                    //testezinho basico
                    //console.log(dados);

                    // agora é pra valer. Vai resgatar os dados da API e exibir lá naquela div vazia do html que ta com id "resultado"

                    // Ao ter sucesso a função dados vai procurar dentro do html pelo id resultado e colocar os dados lá dentro
                    // pra ficar mais bonitinho uso a "Template String" pra concatenar com o texto
                    $('#resultado').html(`
                            <p><strong>Rua: </strong>${dados.logradouro}</p>  
                            <p><strong>Bairro: </strong>${dados.bairro}</p>
                            <p><strong>Cidade: </strong>${dados.localidade}/${dados.uf}</p>
                            <p><strong>Regiao: </strong>${dados.regiao}</p>

                        `); // lembrando que esse sifrão aqui de cima é de concatenar, não da Jquery
                },

            });
    });
});