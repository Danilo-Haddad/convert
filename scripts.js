const USD = 5.25;
const EUR = 6.18;
const GBP = 7.14;


const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")


// Manipulando o input amount para receber somente números. Pega o valor digitado e exibe no console
amount.addEventListener ("input", function (e) {
 const HasCharacteresRegex = /\D+/g
 amount.value = amount.value.replace(HasCharacteresRegex, "")
})

// Capturando o envio do formulário submit = enviado

form.onsubmit = (event) => {
  event.preventDefault()
  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$");
      break;
    case "EUR":
      convertCurrency(amount.value, EUR, "€");
      break;
    case "GBP":
      convertCurrency(amount.value, GBP," £");
      break;
    default:
      alert("Selecione uma moeda para conversão")
  }
}

//Função para converter moeda

function convertCurrency( amount, price, symbol) {
  try {
    // exububdio a cotação da moeda selecionada
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    let total = amount * price
    total = formatCurrencyBRL(total).replace("R$", "")
     // exibe o resultado total
    result.textContent = `${total} Reais`

    // aplica a classe que exite o footert para mostrar o resultado
    footer.classList.add("show-result")
  
  } catch (error) {
    console.log(error)
    // remove a class do footer removendo ele da tela
     footer.classList.remove("show-result")
    alert("Ocorreu um erro na conversão, tente novamente")
    
  }
}

// formata a moeda em real brasileiro
function formatCurrencyBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
}