import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Modal, Linking, StyleSheet, ActivityIndicator, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/contexts/AppContext';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import NewsTab from './src/screens/NewsTab';
import CalendarTab from './src/screens/CalendarTab';
import AlertsTab from './src/screens/AlertsTab';
import GuaibaTab from './src/screens/GuaibaTab';
import GalleryTab from './src/screens/GalleryTab';
import MarketTab from './src/screens/MarketTab';
import ContactsTab from './src/screens/ContactsTab';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const EMERGENCY = [
  { name: 'SAMU', tel: '192', desc: 'Emergência médica' },
  { name: 'Bombeiros', tel: '193', desc: 'Incêndio e resgate' },
  { name: 'Defesa Civil', tel: '199', desc: 'Desastres e enchentes' },
  { name: 'Capitania dos Portos', tel: '(51) 3228-0344', desc: 'Emergência no rio' },
  { name: 'Brigada Militar', tel: '190', desc: 'Polícia' },
];

// ─── SOS Modal ───
function SOSModal({ visible, onClose }) {
  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={s.sosOverlay}>
        <View style={s.sosContent}>
          <Text style={{ fontSize: 48, textAlign: 'center', marginBottom: 8 }}>🚨</Text>
          <Text style={s.sosTitle}>Emergência</Text>
          <Text style={s.sosSub}>Toque no número para ligar</Text>
          {EMERGENCY.map((c, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => Linking.openURL('tel:' + c.tel.replace(/[^\d+]/g, ''))}
              activeOpacity={0.7}
              style={s.sosRow}
            >
              <View>
                <Text style={s.sosName}>{c.name}</Text>
                <Text style={s.sosDesc}>{c.desc}</Text>
              </View>
              <View style={s.sosTelBox}>
                <Text style={s.sosTel}>{c.tel}</Text>
              </View>
            </TouchableOpacity>
          ))}
          <TouchableOpacity onPress={onClose} style={s.sosClose}>
            <Text style={s.sosCloseTxt}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

// ─── App Header ───
function AppHeader({ navigation }) {
  const { user } = useApp();
  const [showSOS, setShowSOS] = useState(false);
  const insets = useSafeAreaInsets();

  return (
    <View style={[s.header, { paddingTop: insets.top + 8 }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0d1b2a" />
      <View style={s.headerRow}>
        <View style={s.headerLeft}>
          <Image source={require('./assets/icon.png')} style={s.headerLogo} />
          <View>
            <Text style={s.headerTitle}>Vila dos Pescadores</Text>
            <Text style={s.headerSub}>Avenida Guaíba — Porto Alegre</Text>
          </View>
        </View>
        <View style={s.headerRight}>
          <TouchableOpacity onPress={() => setShowSOS(true)} style={s.sosBtn}>
            <Text style={s.sosBtnTxt}>SOS</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={s.profileBtn}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={s.profileImg} />
            ) : (
              <Text style={{ fontSize: 20 }}>👤</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
      <SOSModal visible={showSOS} onClose={() => setShowSOS(false)} />
    </View>
  );
}

// ─── Tab Icons ───
const TAB_ICONS = {
  Notícias: { active: '📰', inactive: '📰' },
  Agenda: { active: '📅', inactive: '📅' },
  Alertas: { active: '🚨', inactive: '🚨' },
  Guaíba: { active: '🌊', inactive: '🌊' },
  Galeria: { active: '📸', inactive: '📸' },
  Trocas: { active: '🐟', inactive: '🐟' },
  Contatos: { active: '📞', inactive: '📞' },
};

// ─── Main Tabs ───
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route, navigation }) => ({
        header: () => <AppHeader navigation={navigation} />,
        tabBarIcon: ({ focused }) => {
          const icons = TAB_ICONS[route.name] || { active: '📌', inactive: '📌' };
          return <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{focused ? icons.active : icons.inactive}</Text>;
        },
        tabBarActiveTintColor: '#1a5276',
        tabBarInactiveTintColor: '#aaa',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 2,
          borderTopColor: '#eaeaea',
          height: 65,
          paddingBottom: 8,
          paddingTop: 6,
        },
      })}
    >
      <Tab.Screen name="Notícias" component={NewsTab} />
      <Tab.Screen name="Agenda" component={CalendarTab} />
      <Tab.Screen name="Alertas" component={AlertsTab} />
      <Tab.Screen name="Guaíba" component={GuaibaTab} />
      <Tab.Screen name="Galeria" component={GalleryTab} />
      <Tab.Screen name="Trocas" component={MarketTab} />
      <Tab.Screen name="Contatos" component={ContactsTab} />
    </Tab.Navigator>
  );
}

// ─── Auth Stack ───
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
}

// ─── App Stack (logged in) ───
function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Meu Perfil',
          headerStyle: { backgroundColor: '#0d1b2a' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
        }}
      />
    </Stack.Navigator>
  );
}

// ─── Root Navigation ───
function RootNavigation() {
  const { user, loading } = useApp();

  if (loading) {
    return (
      <View style={s.loading}>
        <Image source={require('./assets/icon.png')} style={{ width: 100, height: 100, borderRadius: 24, marginBottom: 16 }} />
        <ActivityIndicator size="large" color="#2980b9" />
        <Text style={{ color: 'rgba(255,255,255,0.5)', marginTop: 16, fontSize: 14 }}>Carregando...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

// ─── App Entry ───
export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <RootNavigation />
      </AppProvider>
    </SafeAreaProvider>
  );
}

// ─── Styles ───
const s = StyleSheet.create({
  loading: {
    flex: 1, backgroundColor: '#0d1b2a', alignItems: 'center', justifyContent: 'center',
  },
  header: {
    backgroundColor: '#0d1b2a', paddingHorizontal: 16, paddingBottom: 12,
  },
  headerRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1,
  },
  headerLogo: {
    width: 44, height: 44, borderRadius: 12, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)',
  },
  headerTitle: {
    fontSize: 18, fontWeight: '700', color: '#fff',
  },
  headerSub: {
    fontSize: 11, color: 'rgba(255,255,255,0.5)',
  },
  headerRight: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
  },
  sosBtn: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: '#e74c3c',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#e74c3c', shadowOpacity: 0.4, shadowRadius: 8, elevation: 5,
  },
  sosBtnTxt: {
    color: '#fff', fontSize: 12, fontWeight: '900',
  },
  profileBtn: {
    width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
  },
  profileImg: {
    width: 38, height: 38, borderRadius: 19,
  },
  // SOS Modal
  sosOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', padding: 20,
  },
  sosContent: {
    backgroundColor: '#fff', borderRadius: 24, padding: 24,
  },
  sosTitle: {
    fontSize: 24, fontWeight: '800', color: '#e74c3c', textAlign: 'center',
  },
  sosSub: {
    fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 16,
  },
  sosRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, borderRadius: 16, backgroundColor: '#fdf2f2',
    borderWidth: 2, borderColor: '#f5c6cb', marginBottom: 10, minHeight: 65,
  },
  sosName: { fontSize: 18, fontWeight: '800', color: '#1a1a2e' },
  sosDesc: { fontSize: 13, color: '#888', marginTop: 2 },
  sosTelBox: {
    backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 10,
    borderRadius: 12, borderWidth: 2, borderColor: '#e74c3c',
  },
  sosTel: { fontSize: 20, fontWeight: '900', color: '#e74c3c' },
  sosClose: {
    marginTop: 10, padding: 16, borderRadius: 14, backgroundColor: '#eee', alignItems: 'center',
  },
  sosCloseTxt: { fontSize: 17, fontWeight: '700', color: '#555' },
});
