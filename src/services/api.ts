// src/services/api.ts
import axios, { AxiosError } from 'axios';
import { Alert } from 'react-native';

// 1. Acessamos a variável de ambiente como antes
const baseURL = process.env.EXPO_PUBLIC_API_URL;

// 2. Verificação de segurança para garantir que a variável existe
if (!baseURL) {
  // Em vez de um erro que quebra o app, podemos mostrar um alerta mais amigável
  Alert.alert(
    'Erro de Configuração',
    'A URL da API não foi encontrada. Verifique o arquivo .env e reinicie o aplicativo.'
  );
  // Lançamos o erro para interromper a execução e evitar mais problemas
  throw new Error("EXPO_PUBLIC_API_URL não está definida.");
}

console.log(`[API Setup] Conectando à API em: ${baseURL}`);

// 3. Criando a instância do Axios com configurações robustas
const api = axios.create({
  baseURL: baseURL,

  // 3.1. Timeout: Essencial para não deixar o app "congelado" indefinidamente
  // Se uma requisição demorar mais de 10 segundos, ela será cancelada.
  timeout: 10000, // 10 segundos em milissegundos

  // 3.2. Headers Padrão: Útil para definir o tipo de conteúdo esperado
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// 4. INTERCEPTORS: A parte mais poderosa para uma configuração completa

// 4.1. Interceptor de Resposta (para tratamento de erros centralizado)
api.interceptors.response.use(
  // A primeira função é para respostas com sucesso (status 2xx).
  // Não precisamos fazer nada, apenas retornamos a resposta.
  (response) => response,

  // A segunda função é para tratar TODOS os erros de requisição em um só lugar.
  (error: AxiosError) => {
    // Se não houver resposta do servidor (ex: erro de rede, timeout, IP errado)
    if (!error.response) {
      console.error('[API Error] Erro de rede ou servidor não respondeu:', error.message);
      Alert.alert(
        'Erro de Conexão',
        'Não foi possível se conectar ao servidor do PDV. Verifique se o IP está correto e se você está na mesma rede Wi-Fi.'
      );
    } else {
      // O servidor respondeu, mas com um código de erro (4xx, 5xx)
      console.error(`[API Error] Status: ${error.response.status}`, error.response.data);

      // Tratamento para erros específicos
      switch (error.response.status) {
        case 401:
          // Exemplo para o futuro: Se o usuário não estiver autenticado.
          // Aqui você poderia deslogar o usuário e levá-lo para a tela de login.
          Alert.alert('Sessão Expirada', 'Por favor, faça login novamente.');
          break;
        case 404:
          Alert.alert('Não Encontrado', 'O recurso que você está procurando não existe no servidor.');
          break;
        case 500:
          Alert.alert('Erro no Servidor', 'Ocorreu um problema inesperado no servidor do PDV. Tente novamente mais tarde.');
          break;
        default:
          // Para outros erros (400, 403, etc.)
          Alert.alert('Erro', 'Ocorreu um erro ao processar sua solicitação.');
      }
    }

    // É importante rejeitar a promessa para que o .catch() nas telas funcione se necessário
    return Promise.reject(error);
  }
);

// Futuramente: Você pode adicionar um interceptor de REQUISIÇÃO aqui
// para adicionar um token de autenticação a cada chamada, por exemplo.
// api.interceptors.request.use(async (config) => {
//   const token = await AsyncStorage.getItem('user_token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

export default api;