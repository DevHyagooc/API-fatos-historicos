import express from 'express';
import {buscarFato, validaAno} from './services/service.js'

const app = express();

app.get('/', (req, res) => {
   let ano = req.query.ano;
   let validator = validaAno(ano);

   if(validator === true){
      let fato = buscarFato(ano);
   
      res.json({ano: ano, fato: fato});
   }
   else{
      res.status(400).json({error: validator})
   }
})

app.listen(8080 , () => {
    let data = new Date();
    console.log('Servidor node iniciado em: ' + data);
});