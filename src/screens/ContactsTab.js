import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { useApp } from '../contexts/AppContext';
import { STitle, SSub } from '../components/shared';

export default function ContactsTab() {
  const { contacts } = useApp();
  const call = (tel) => Linking.openURL('tel:'+tel.replace(/[^\d+]/g,''));
  const Section = ({title,icon,items,urgent}) => (
    <View>
      <Text style={{marginTop:14,marginBottom:8,fontSize:18,fontWeight:'800',color:urgent?'#cb4335':'#1a5276'}}>{icon}  {title}</Text>
      {items.map((c,i)=>(
        <TouchableOpacity key={i} onPress={()=>call(c.tel)} activeOpacity={0.7} style={[s.row,urgent&&{borderColor:'#f5c6cb',borderWidth:2}]}>
          <View style={{flex:1}}>
            <Text style={{fontSize:18,fontWeight:'800',color:'#1a1a2e'}}>{c.name}</Text>
            <Text style={{fontSize:14,color:'#888',marginTop:4}}>{c.desc}</Text>
          </View>
          <View style={{backgroundColor:urgent?'#fde8e8':'#d4e6f1',paddingHorizontal:18,paddingVertical:12,borderRadius:14,borderWidth:urgent?2:0,borderColor:'#cb4335'}}>
            <Text style={{fontSize:18,fontWeight:'900',color:urgent?'#cb4335':'#1a5276'}}>{c.tel}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
  return (
    <ScrollView style={s.c} contentContainerStyle={s.p}>
      <STitle>Contatos Importantes</STitle>
      <SSub>Toque no número para ligar diretamente</SSub>
      <Section title="Emergência" icon="🚨" items={contacts.filter(c=>c.urgent)} urgent />
      <Section title="Serviços e Comunidade" icon="📋" items={contacts.filter(c=>!c.urgent)} />
    </ScrollView>
  );
}
const s = StyleSheet.create({
  c:{flex:1,backgroundColor:'#f4f5f7'},p:{padding:16,paddingBottom:100},
  row:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',backgroundColor:'#fff',borderRadius:20,padding:18,marginBottom:10,shadowColor:'#000',shadowOffset:{width:0,height:2},shadowOpacity:0.06,shadowRadius:8,elevation:3,borderWidth:1.5,borderColor:'#eaeaea'},
});
