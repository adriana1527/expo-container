import React from "react";
import { ScrollView } from 'react-native';
import Titulo from "./componentes/Titulo";
import Saudacao from './componentes/Saudacao';
import FotoPerfil from "./componentes/FotoPerfil";
import CartaoUsuario from "./componentes/CartaoUsuario";

export default function App() {

  return(
    <h1> Olá</h1>
  )
  // return(<ScrollView>
  //  <Titulo/>
  //   <Saudacao nome='Adriana'/>
  //   <FotoPerfil/>

  //   <CartaoUsuario
  //     nome='joão da silva'
  //     descrição='Programador Mobile'
  //     img='perfil00'
  //     />

  
  //   </ScrollView>
  // )
}

