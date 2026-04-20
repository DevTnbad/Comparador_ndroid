# Compara Preço - React Native + SQLite

App Android simples para comparar o preço de 2 ou mais produtos com gramaturas ou volumes diferentes.

## O que esta base já faz
- comparação manual de 2 ou mais produtos
- cálculo por **kg** ou **litro**
- tratamento de **empate**
- histórico salvo em **SQLite**
- anexar foto por item usando **câmera** ou **galeria**
- parser inicial para tentar identificar preço e peso/volume a partir de texto

## O que ficou isolado para evitar erros
A camada de OCR real está isolada em:

```ts
src/services/ocr.ts
```

Nesta base ela retorna texto vazio de propósito. Isso foi feito para não amarrar o projeto a uma biblioteca nativa extra que possa quebrar sua configuração logo no início.

## Exemplo de igualdade correta
- 500 g por R$ 1,00 = R$ 2,00/kg
- 1 kg por R$ 2,00 = R$ 2,00/kg

Resultado:
- empate em 1º lugar

## Requisitos
- Node.js instalado
- VS Code
- Android Studio configurado
- emulador Android ou celular Android com Expo Go

## Como instalar
No terminal, dentro da pasta do projeto:

```bash
npm install
```

## Como rodar
```bash
npx expo start
```

Para abrir no Android:
- pressione `a` no terminal com emulador aberto
- ou escaneie o QR Code no celular com o app Expo Go

## Estrutura principal
```text
src/
  components/
  constants/
  database/
  hooks/
  navigation/
  screens/
  services/
  styles/
  types/
  utils/
```

## Ordem ideal de evolução
1. validar a comparação manual
2. validar histórico SQLite
3. validar câmera/galeria
4. depois integrar OCR real em `src/services/ocr.ts`

## Bibliotecas usadas
- expo
- react-native
- expo-sqlite
- expo-image-picker

## Referências
A criação de apps Expo com `create-expo-app` e o uso de `expo-sqlite` e `expo-image-picker` seguem a documentação oficial do Expo. citeturn663918search0turn663918search1turn663918search2


## Nota de compatibilidade

Este projeto está configurado para **Expo SDK 54**, com **React 19.1.0** e **React Native 0.81.4**, para manter compatibilidade coerente de dependências.
