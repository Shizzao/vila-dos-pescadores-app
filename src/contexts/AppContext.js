import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext();

const ADMIN_EMAIL = 'admin@vilapescadores.com';

const INITIAL_NEWS = [
  { id: '1', title: 'Festa de São Pedro dos Pescadores 2026', text: 'A tradicional Festa de São Pedro acontecerá no dia 29 de junho na sede da Associação. Haverá almoço comunitário, música ao vivo e bênção dos barcos. Confirmem presença com a diretoria!', date: '01/06/2026', cat: 'Evento' },
  { id: '2', title: 'Reunião Mensal da Associação', text: 'Pauta: prestação de contas do semestre, manutenção do trapiche e organização da Festa de São Pedro. A presença de todos é muito importante.', date: '28/05/2026', cat: 'Reunião' },
  { id: '3', title: 'Oficina de Redes Artesanais para Jovens', text: 'Mestre Joaquim vai ensinar técnicas tradicionais de confecção de redes de pesca. Será no sábado, das 9h às 12h, no galpão da Associação. Tragam os filhos e netos!', date: '25/05/2026', cat: 'Cultura' },
  { id: '4', title: 'Nova Rampa de Acesso ao Rio Concluída', text: 'Depois de meses de luta, a nova rampa de acesso ao rio ficou pronta. Agradecemos a todos que participaram das reuniões.', date: '20/05/2026', cat: 'Conquista' },
  { id: '5', title: 'Feira do Peixe — Todo Sábado', text: 'Todo sábado, das 7h às 13h, peixe fresco direto dos barcos na praça da Vila. Tragam a família!', date: '18/05/2026', cat: 'Feira' },
];

const INITIAL_EVENTS = [
  { id: '1', title: 'Reunião Mensal', date: '2026-06-05', time: '19h', local: 'Sede da Associação', type: 'reuniao' },
  { id: '2', title: 'Oficina de Culinária do Peixe', date: '2026-06-08', time: '10h', local: 'Galpão Comunitário', type: 'cultura' },
  { id: '3', title: 'Mutirão de Limpeza da Orla', date: '2026-06-12', time: '8h', local: 'Orla do Guaíba', type: 'comunidade' },
  { id: '5', title: 'Feira do Peixe', date: '2026-06-07', time: '7h', local: 'Praça da Vila', type: 'feira' },
  { id: '8', title: 'Festa de São Pedro', date: '2026-06-29', time: '11h', local: 'Sede da Associação', type: 'festa' },
  { id: '9', title: 'Roda de Histórias do Rio', date: '2026-06-18', time: '18h', local: 'Trapiche', type: 'cultura' },
  { id: '10', title: 'Assembleia — Defeso 2026', date: '2026-06-22', time: '19h', local: 'Sede da Associação', type: 'reuniao' },
];

const INITIAL_HEALTH = [
  { id: '1', title: 'Vacinação contra Gripe', text: 'Aberta para maiores de 60 anos e gestantes. UBS Santa Tereza, segunda a sexta, das 8h às 17h. Leve documento com foto.', sev: 'info', source: 'Secretaria de Saúde' },
  { id: '2', title: 'COVID-19 — Dose de Reforço', text: 'Disponível para todos acima de 18 anos. Leve documento com foto e carteira de vacinação.', sev: 'info', source: 'Secretaria de Saúde' },
  { id: '3', title: 'Alerta de Dengue na Região Sul', text: 'Casos aumentando. Elimine água parada! Sintomas: febre alta, dor forte no corpo e atrás dos olhos. Procure a UBS.', sev: 'warning', source: 'Vigilância Epidemiológica' },
];

const INITIAL_WEATHER = [
  { id: '1', title: 'Vento Forte Hoje à Tarde', text: 'Ventos de até 70 km/h previstos. Embarcações pequenas NÃO devem sair ao rio.', sev: 'danger', source: 'INMET' },
  { id: '2', title: 'Chuva Forte na Quarta-feira', text: 'Previsão de 50mm de chuva em 24 horas. Possível elevação do nível do Guaíba.', sev: 'warning', source: 'MetSul' },
];

const CONTACTS = [
  { name: 'SAMU', tel: '192', desc: 'Emergência médica', urgent: true },
  { name: 'Bombeiros', tel: '193', desc: 'Incêndio e resgate', urgent: true },
  { name: 'Defesa Civil', tel: '199', desc: 'Desastres e enchentes', urgent: true },
  { name: 'Capitania dos Portos', tel: '(51) 3228-0344', desc: 'Emergência no rio', urgent: true },
  { name: 'Brigada Militar', tel: '190', desc: 'Polícia', urgent: true },
  { name: 'UBS Santa Tereza', tel: '(51) 3289-xxxx', desc: 'Posto de saúde', urgent: false },
  { name: 'CRAS Zona Sul', tel: '(51) 3289-xxxx', desc: 'Assistência social', urgent: false },
  { name: 'Associação', tel: '(51) 99xxx-0000', desc: 'Nossa sede', urgent: false },
];

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [savedUser, savedUsers, savedPhotos, savedProducts] = await Promise.all([
        AsyncStorage.getItem('currentUser'),
        AsyncStorage.getItem('users'),
        AsyncStorage.getItem('photos'),
        AsyncStorage.getItem('products'),
      ]);
      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedUsers) setUsers(JSON.parse(savedUsers));
      if (savedPhotos) setPhotos(JSON.parse(savedPhotos));
      if (savedProducts) setProducts(JSON.parse(savedProducts));
    } catch (e) {
      console.log('Error loading data:', e);
    }
    setLoading(false);
  };

  const saveUsers = async (newUsers) => {
    setUsers(newUsers);
    await AsyncStorage.setItem('users', JSON.stringify(newUsers));
  };

  const savePhotos = async (newPhotos) => {
    setPhotos(newPhotos);
    await AsyncStorage.setItem('photos', JSON.stringify(newPhotos));
  };

  const saveProducts = async (newProducts) => {
    setProducts(newProducts);
    await AsyncStorage.setItem('products', JSON.stringify(newProducts));
  };

  // Auth
  const register = async (name, email, password, avatar) => {
    const existing = users.find(u => u.email === email);
    if (existing) return { ok: false, msg: 'Este email já está cadastrado.' };
    const newUser = {
      id: Date.now().toString(),
      name, email, password, avatar,
      isAdmin: email === ADMIN_EMAIL,
      createdAt: new Date().toISOString(),
    };
    const updated = [...users, newUser];
    await saveUsers(updated);
    setUser(newUser);
    await AsyncStorage.setItem('currentUser', JSON.stringify(newUser));
    return { ok: true };
  };

  const login = async (email, password) => {
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { ok: false, msg: 'Email ou senha incorretos.' };
    setUser(found);
    await AsyncStorage.setItem('currentUser', JSON.stringify(found));
    return { ok: true };
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('currentUser');
  };

  const resetPassword = async (email) => {
    const found = users.find(u => u.email === email);
    if (!found) return { ok: false, msg: 'Email não encontrado.' };
    // In a real app this would send an email. Here we just show the password.
    return { ok: true, msg: `Sua senha é: ${found.password}` };
  };

  const updateProfile = async (updates) => {
    const updatedUser = { ...user, ...updates };
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    setUser(updatedUser);
    await saveUsers(updatedUsers);
    await AsyncStorage.setItem('currentUser', JSON.stringify(updatedUser));
  };

  // Photos
  const addPhoto = async (uri, caption) => {
    const photo = {
      id: Date.now().toString(),
      uri, caption,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      createdAt: new Date().toISOString(),
    };
    await savePhotos([photo, ...photos]);
  };

  const editPhoto = async (photoId, caption) => {
    const updated = photos.map(p => p.id === photoId ? { ...p, caption } : p);
    await savePhotos(updated);
  };

  const deletePhoto = async (photoId) => {
    const photo = photos.find(p => p.id === photoId);
    if (!photo) return false;
    if (photo.userId !== user.id && !user.isAdmin) return false;
    await savePhotos(photos.filter(p => p.id !== photoId));
    return true;
  };

  // Products
  const addProduct = async (title, description, price, category, image) => {
    const product = {
      id: Date.now().toString(),
      title, description, price, category, image,
      userId: user.id,
      userName: user.name,
      userPhone: '(51) 99xxx-xxxx',
      createdAt: new Date().toISOString(),
    };
    await saveProducts([product, ...products]);
  };

  const editProduct = async (productId, updates) => {
    const updated = products.map(p => p.id === productId ? { ...p, ...updates } : p);
    await saveProducts(updated);
  };

  const deleteProduct = async (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return false;
    if (product.userId !== user.id && !user.isAdmin) return false;
    await saveProducts(products.filter(p => p.id !== productId));
    return true;
  };

  const canEdit = (item) => {
    if (!user) return false;
    return item.userId === user.id || user.isAdmin;
  };

  const value = {
    user, loading,
    login, logout, register, resetPassword, updateProfile,
    photos, addPhoto, editPhoto, deletePhoto,
    products, addProduct, editProduct, deleteProduct,
    canEdit,
    news: INITIAL_NEWS,
    events: INITIAL_EVENTS,
    health: INITIAL_HEALTH,
    weather: INITIAL_WEATHER,
    contacts: CONTACTS,
    guaiba: {
      level: 1.12, normal: 1.0, alertLvl: 2.5, flood: 3.0,
      trend: 'estável', updated: '14:30 de hoje',
      wind: { speed: 25, dir: 'Sudeste', gusts: 45 },
      waterTemp: 16, sky: 'Parcialmente nublado',
      forecast: [
        { day:'Seg', level:1.12, rain:false }, { day:'Ter', level:1.15, rain:false },
        { day:'Qua', level:1.45, rain:true }, { day:'Qui', level:1.60, rain:true },
        { day:'Sex', level:1.35, rain:false }, { day:'Sáb', level:1.20, rain:false },
        { day:'Dom', level:1.10, rain:false },
      ],
    },
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
