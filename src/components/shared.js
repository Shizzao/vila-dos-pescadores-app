import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const C = { primary:'#1a5276', text:'#1a1a2e' };

export function Card({ children, style, onPress }) {
  const W = onPress ? TouchableOpacity : View;
  return <W onPress={onPress} activeOpacity={0.7} style={[s.card, style]}>{children}</W>;
}
export function Badge({ text, color }) {
  return <View style={[s.badge,{backgroundColor:color}]}><Text style={s.badgeTxt}>{text}</Text></View>;
}
export function STitle({ children }) { return <Text style={s.title}>{children}</Text>; }
export function SSub({ children }) { return <Text style={s.sub}>{children}</Text>; }
export function BigBtn({ label, onPress, color, icon }) {
  return (
    <TouchableOpacity style={[s.btn,{backgroundColor:color||C.primary}]} onPress={onPress} activeOpacity={0.7}>
      <Text style={s.btnTxt}>{icon?icon+'  ':''}{label}</Text>
    </TouchableOpacity>
  );
}
export function catColor(c) {
  return {Evento:'#d35400',Reunião:'#2471a3',Cultura:'#7d3c98',Conquista:'#1e8449',Feira:'#148f77',reuniao:'#2471a3',cultura:'#7d3c98',comunidade:'#1e8449',feira:'#148f77',festa:'#d35400',Pescado:'#148f77',Equipamento:'#2471a3',Serviço:'#7d3c98'}[c]||'#5d6d7e';
}

const s = StyleSheet.create({
  card:{backgroundColor:'#fff',borderRadius:20,padding:20,shadowColor:'#000',shadowOffset:{width:0,height:2},shadowOpacity:0.06,shadowRadius:8,elevation:3,borderWidth:1.5,borderColor:'#eaeaea'},
  badge:{paddingHorizontal:14,paddingVertical:5,borderRadius:24},
  badgeTxt:{fontSize:12,fontWeight:'800',color:'#fff'},
  title:{fontSize:26,fontWeight:'700',color:C.text,marginBottom:6},
  sub:{fontSize:16,color:'#777',marginBottom:12,lineHeight:22},
  btn:{borderRadius:18,padding:20,alignItems:'center',marginTop:12},
  btnTxt:{color:'#fff',fontSize:17,fontWeight:'800'},
});
