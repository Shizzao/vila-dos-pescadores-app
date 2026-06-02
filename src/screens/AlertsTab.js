import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../contexts/AppContext';
import { Card, STitle } from '../components/shared';

const SEV = { info:{bg:'#e8f4fd',bdr:'#2471a3'}, warning:{bg:'#fef3e2',bdr:'#d4ac0d'}, danger:{bg:'#fde8e8',bdr:'#cb4335'} };

export default function AlertsTab() {
  const { health, weather } = useApp();
  const [tab, setTab] = useState('saude');
  const items = tab === 'saude' ? health : weather;
  return (
    <ScrollView style={s.c} contentContainerStyle={s.p}>
      <STitle>Alertas Importantes</STitle>
      <View style={{flexDirection:'row',borderRadius:16,overflow:'hidden',borderWidth:2.5,borderColor:'#ddd',marginBottom:16}}>
        {[{id:'saude',lb:'🏥  Saúde'},{id:'meteo',lb:'🌦️  Meteorologia'}].map(t => (
          <TouchableOpacity key={t.id} onPress={() => setTab(t.id)} style={{flex:1,padding:16,alignItems:'center',backgroundColor:tab===t.id?'#1a5276':'#f5f5f5'}}>
            <Text style={{fontSize:16,fontWeight:'800',color:tab===t.id?'#fff':'#555'}}>{t.lb}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {items.map(a => {
        const sv = SEV[a.sev] || SEV.info;
        return (
          <Card key={a.id} style={{backgroundColor:sv.bg,borderLeftWidth:6,borderLeftColor:sv.bdr,marginBottom:12}}>
            <Text style={{fontSize:18,fontWeight:'800',color:'#1a1a2e',marginBottom:10}}>{a.sev==='danger'?'🔴':'⚠️'}  {a.title}</Text>
            <Text style={{fontSize:17,color:'#333',lineHeight:28}}>{a.text}</Text>
            <Text style={{marginTop:12,fontSize:13,color:'#888',fontWeight:'600'}}>Fonte: {a.source}</Text>
          </Card>
        );
      })}
    </ScrollView>
  );
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#f4f5f7'}, p:{padding:16,paddingBottom:100} });
