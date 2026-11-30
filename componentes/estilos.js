import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  tela:{
    flex:1,
    backgroundColor:'rgb(50, 50, 60)',
  },
  titulo:{
    fontSize:38,
    color:'rgb(245, 244, 255)',
  },
  subtitulo:{
    fontSize:22,
    color:'rgb(130, 110, 255)',
  },
  paragrafo:{
    fontSize:18,
    color:'rgb(245, 244, 255)',
  },
  rotulo:{
    fontSize:22,
    color:'rgb(245, 244, 255)',
  },
  btn_padrao:{
    width:'60%',
    aspectRatio:'1/0.20',
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'rgb(130, 110, 255)',
    borderRadius:20,
  },
  cx_texto:{
    backgroundColor:'rgb(235, 242, 250)',
    color:'rgb(20, 20, 40)',
    borderRadius:20,
  },
  mira:{
    width:'75%',
    aspectRatio:5/3
  },
  quina:{
    position:'absolute',
    borderColor:'#ffffff',
    width:'15%',
    aspectRatio:1,
    borderRadius:5
  },
  topoEsquerdo:{
    top:0,
    left:0,
    borderTopWidth:4,
    borderLeftWidth:4
  },
  topoDireito:{
    top:0,
    right:0,
    borderTopWidth:4,
    borderRightWidth:4
  },
  baseDireita:{
    bottom:0,
    right:0,
    borderBottomWidth:4,
    borderRightWidth:4
  },
  baseEsquerda:{
    bottom:0,
    left:0,
    borderBottomWidth:4,
    borderLeftWidth:4
  },
});