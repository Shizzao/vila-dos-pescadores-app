# Vila dos Pescadores — App React Native

App comunitário da Associação Vila dos Pescadores.
Avenida Guaíba — Porto Alegre, RS.

## Funcionalidades

- Login / Cadastro com foto de perfil
- Esqueci minha senha / Visualizar senha
- Feed de notícias da comunidade
- Agenda de eventos
- Alertas de saúde e meteorologia
- Monitor do nível do Guaíba em tempo real
- Galeria de fotos (postar, editar legenda, apagar)
- Classificados/Trocas (postar, editar, apagar produtos)
- Contatos de emergência com discagem direta
- Botão SOS sempre visível
- Perfil do usuário editável
- Permissões: só o autor ou o admin pode editar/apagar

## Como rodar

1. Instale o Node.js: https://nodejs.org (versão LTS)
2. Instale o Expo CLI: npm install -g expo-cli
3. Na pasta do projeto: npm install
4. Rode: npx expo start
5. No celular, instale o app "Expo Go" (Google Play ou App Store)
6. Escaneie o QR Code que aparece no terminal

## Como publicar para Android/iOS

### Android (APK ou Google Play):
1. npx expo login (crie conta em expo.dev)
2. npx eas build --platform android
3. Baixe o APK gerado e instale no celular
4. Para Google Play: npx eas submit --platform android

### iOS (App Store):
1. Precisa de um Mac com Xcode
2. npx eas build --platform ios
3. npx eas submit --platform ios

## Conta de administrador
Email: admin@vilapescadores.com
(Crie com qualquer senha no primeiro uso)

O admin pode editar e apagar qualquer foto ou anúncio.
Usuários comuns só podem editar/apagar seus próprios conteúdos.
