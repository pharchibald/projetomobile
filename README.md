# MyApp Mobile — Desafio 2

Projeto acadêmico em React Native, Expo e JavaScript. Login exclusivamente demonstrativo: aluno@teste.com / 123456.

## Executar
1. Abra esta pasta no VS Code.
2. Execute `npm install` e `npx expo install --fix`.
3. Execute `npx expo start` e leia o QR Code no Expo Go Android compatível com o SDK.

## EAS
- `npx eas-cli@latest login`
- `npx eas-cli@latest whoami`
- `npx eas-cli@latest init`
- `npx eas-cli@latest build:configure` (preserve o perfil preview com channel preview e buildType apk)
- `npx eas-cli@latest build --platform android --profile preview`
- Instale o APK e teste as telas.
- `npx expo install expo-updates`
- `npx eas-cli@latest update:configure`
- Gere e instale outro APK pelo mesmo comando de build.
- Em src/screens/Dashboard.js, altere a saudação para: Olá! Este aplicativo recebeu uma atualização.
- `npx eas-cli@latest update --branch preview --message "Atualização do Dashboard" --environment preview`
- Confirme que o canal preview aponta para a branch preview. Abra o aplicativo conectado à internet e reinicie após baixar a atualização.

## Entrega
GitHub, usuário e link Expo.dev, APK, capturas das três telas, projeto cadastrado, build concluído e atualização publicada. Não publique senhas pessoais ou tokens.

O projectId não foi preenchido: será gerado na sua conta. O projeto não foi compilado nem testado em dispositivo neste ambiente.
