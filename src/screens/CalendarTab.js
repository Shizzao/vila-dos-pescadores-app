import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useApp } from '../contexts/AppContext';
import { Card, STitle, SSub, catColor } from '../components/shared';

const DAYS = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

export default function CalendarTab() {
  const { events } = useApp();
  const sorted = [...events].sort((a,b) => new Date(a.date)-new Date(b.date));
  return (
    <ScrollView style={s.c} contentContainerStyle={s.p}>
      <STitle>Agenda de Junho</STitle>
      <SSub>Próximos eventos e compromissos</SSub>
      {sorted.map(ev => {
        const d = new Date(ev.date+'T12:00:00');
        const color = catColor(ev.type);
        return (
          <Card key={ev.id} style={{marginBottom:12}}>
            <View style={{flexDirection:'row',gap:16,alignItems:'center'}}>
              <View style={{width:68,height:68,borderRadius:18,alignItems:'center',justifyContent:'center',backgroundColor:color+'12',borderWidth:2.5,borderColor:color+'30'}}>
                <Text style={{fontSize:26,fontWeight:'900',color}}>{d.getDate()}</Text>
                <Text style={{fontSize:13,fontWeight:'700',color,textTransform:'uppercase'}}>{DAYS[d.getDay()]}</Text>
              </View>
              <View style={{flex:1}}>
                <Text style={{fontSize:18,fontWeight:'800',color:'#1a1a2e'}}>{ev.title}</Text>
                <Text style={{marginTop:6,fontSize:15,color:'#666'}}>🕐  {ev.time}</Text>
                <Text style={{marginTop:3,fontSize:15,color:'#666'}}>📍  {ev.local}</Text>
              </View>
            </View>
          </Card>
        );
      })}
    </ScrollView>
  );
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#f4f5f7'}, p:{padding:16,paddingBottom:100} });
