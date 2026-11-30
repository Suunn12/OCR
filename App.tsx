import { useState } from 'react';
import Cadastro from './telas/Cadastro';
import Esqueci_minha_senha  from './telas/Esqueci_minha_senha';
import Inicio from './telas/Inicio';
import CameraOCR from './telas/CameraOCR';

type NomeTela = 'Cadastro' | 'Esqueci_minha_senha' | 'Inicio' | 'CameraOCR';
export type MudarTela = (tela:NomeTela) => void;

export default function App() {
  const [tela, DefTela] = useState<NomeTela>('Cadastro');

  const telas = {
    Cadastro: <Cadastro mudarTela={DefTela}/>,
    Esqueci_minha_senha: <Esqueci_minha_senha mudarTela={DefTela}/>,
    Inicio: <Inicio mudarTela={DefTela}/>,
    CameraOCR: <CameraOCR mudarTela={DefTela}/>
  };

  return telas[tela];
}