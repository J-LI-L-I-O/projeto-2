const entrada1 = document.querySelector("#entrada1");
const entrada2 = document.querySelector("#entrada2");
const entrada3 = document.querySelector("#entrada3");
const entrada4 = document.querySelector("#entrada4")

const enviar = document.querySelector("#enviar");
const saida = document.querySelector("#saida");

enviar?.addEventListener("click", () => {
    if (saida && entrada1 instanceof HTMLInputElement) {
        if (entrada2 instanceof HTMLInputElement) {
            if (entrada3 instanceof HTMLInputElement) {
                if (entrada4 instanceof HTMLInputElement) {
                    let nota: number = Number(entrada1.value);
                    let nota2: number = Number(entrada2.value);
                    let nota3: number = Number(entrada3.value);
                    let nota4: number = Number(entrada4.value);

                    let notas: [number, number, number, number] = [nota, nota2, nota3, nota4]

                    let soma = notas.reduce((acumulador, atual) => {
                        return acumulador + atual;
                    }, 0);

                    let media = soma / notas.length;

                    saida.textContent = `A média é: ${media}`;
                }
            }
        }
    }
});