import fatosHistoricos from "../dados/fatos.js";

function buscarFato(ano) {
   let fatoEscolhido = fatosHistoricos.find(fato => {
      return fato.Ano == ano;
   })

   return fatoEscolhido.Fato;
}

function validaAno(ano) {
   if(ano === undefined){
      return "O campo 'ano' é obrigatório";
   }
   else if(isNaN(ano) || ano === ''){
      return "O campo 'ano' precisa ser um número";
   }
   else if(ano < 1920 || ano > 2020){
      return "Escolha um ano entre 1920 e 2020";
   }
   else{
      return true;
   }
}

export {buscarFato, validaAno};