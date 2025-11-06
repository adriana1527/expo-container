import React from "react";
import { ScrollView } from 'react-native';
import Titulo from "./componentes/Titulo";
import Saudacao from './componentes/Saudacao';
import FotoPerfil from "./componentes/FotoPerfil";
import CartaoUsuario from "./componentes/CartaoUsuario";

export default function App() {
  return(<ScrollView>
   
   <Titulo/>
    <Saudacao nome='Richardson'/>
    <FotoPerfil/>

    <CartaoUsuario>
      nome='joão da silva'
      descrição='Programador Mobile'
      img='perfil00'
      />
      
      </CartaoUsuario>
  
    </ScrollView>
  )
}

