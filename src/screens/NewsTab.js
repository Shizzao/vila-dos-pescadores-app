import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../contexts/AppContext';
import { Card, Badge, STitle, SSub, catColor } from '../components/shared';

export default function NewsTab() {
  const { news } = useApp();
  const [open, setOpen] = useState(null);
  return (
    <ScrollView style={s.c} contentContainerStyle={s.p}>
      <STitle>Notícias da Vila</STitle>
      <SSub>Toque na notícia para ler o texto completo</SSub>
      {news.map(n => (
        <Card key={n.id} onPress={() => setOpen(open===n.id?null:n.id)} style={{marginBottom:12}}>
          <View style={{flexDirection:'row',gap:8,alignItems:'center',marginBottom:10,flexWrap:'wrap'}}>
            <Badge text={n.cat} color={catColor(n.cat)} />
            <Text style={{fontSize:14,color:'#999',fontWeight:'600'}}>{n.date}</Text>
          </View>
          <Text style={{fontSize:19,fontWeight:'800',color:'#1a1a2e',lineHeight:28}}>{n.title}</Text>
          {open===n.id && <Text style={{marginTop:14,fontSize:17,color:'#444',lineHeight:28,borderTopWidth:1.5,borderTopColor:'#f0f0f0',paddingTop:14}}>{n.text}</Text>}
          <Text style={{marginTop:12,fontSize:15,color:'#2471a3',fontWeight:'700'}}>{open===n.id?'▲ Fechar':'▼ Ler mais'}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({ c:{flex:1,backgroundColor:'#f4f5f7'}, p:{padding:16,paddingBottom:100} });
