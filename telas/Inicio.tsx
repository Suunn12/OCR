import {StyleSheet, ScrollView, View, Text, Image, TouchableOpacity} from 'react-native'

import { estilos } from '../componentes/estilos';
import type { MudarTela } from '../App';

type InicioProps = {
    mudarTela:MudarTela;
}

export default function Inicio({mudarTela}: InicioProps){

  return(
    <View style={estilos.tela}>
      <ScrollView>
        {/*________Cabecalho*/}
        <View style={{width:'90%', marginTop:'15%', marginHorizontal:'auto', aspectRatio:'1/0.25', gap:'10%', justifyContent:'center'}}>
          <Text style={[estilos.rotulo]}>Aponte sua câmera para escanear comandas.</Text>
          <Text style={[estilos.paragrafo, {fontStyle:'italic', fontWeight:200}]}>*Comandas devem conter a palavra "Pedido" junto da numeração*</Text>
        </View>
        
        {/*________Menu*/}
        <View style={{display:'flex', flexDirection:'row', width:'80%', marginTop:'20%', marginHorizontal:'auto', justifyContent:'center', gap:'10%'}}>
          
          {/*________Botao abrir camera*/}
          <TouchableOpacity style={[estilos.btn_padrao, {width:'30%', aspectRatio:1}]} onPress={() => mudarTela('CameraOCR')}>
            <Image source={require('../assets/icon_camera_novo.png')} style={{height:'80%', aspectRatio:1, tintColor:'white'}}/>
          </TouchableOpacity>
          
          {/*________Botao abrir relatorio*/}
          {/*<TouchableOpacity style={[estilos.btn_padrao, {width:'30%', aspectRatio:1}]}>
            <Image source={require('../assets/icon_relatorio_novo.png')} style={{height:'80%', aspectRatio:1, tintColor:'white'}}/>
          </TouchableOpacity>*/}
        </View>

        {/*________Botao voltar*/}
        <TouchableOpacity style={[estilos.btn_padrao, {marginHorizontal:'auto', marginTop:'90%'}]} onPress={() => mudarTela('Cadastro')}>
          <Text style={estilos.rotulo}>Voltar ⬅</Text>
        </TouchableOpacity>

      </ScrollView>
        {/*________Texto de versao*/}
        <View>
          <Text style={[estilos.paragrafo, {marginBottom:'3%'}]}>Versão Alpha 1.0.0</Text>
        </View>

    </View>
  );
}