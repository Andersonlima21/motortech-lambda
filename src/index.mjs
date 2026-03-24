import { validateCPF } from './cpfValidator.mjs';
import { getClienteByCpf } from './dbClient.mjs';
import { generateToken } from './jwtGenerator.mjs';

export async function handler(event) {
  try {
    const body = typeof event.body === 'string' ? JSON.parse(event.body) : (event.body || {});
    const rawCpf = (body.cpf || '').replace(/\D/g, '');

    if (!rawCpf) {
      return response(400, { success: false, message: 'CPF é obrigatório.' });
    }

    if (!validateCPF(rawCpf)) {
      return response(400, { success: false, message: 'CPF inválido.' });
    }

    const cliente = await getClienteByCpf(rawCpf);
    if (!cliente) {
      return response(404, { success: false, message: 'Cliente não encontrado na base de dados.' });
    }

    const token = generateToken(cliente);

    return response(200, {
      success: true,
      access_token: token,
      token_type: 'bearer',
      expires_in: parseInt(process.env.JWT_TTL || '60') * 60,
      cliente: {
        id: cliente.id,
        nome: cliente.nome
      }
    });
  } catch (error) {
    console.error('Erro na autenticação:', JSON.stringify({
      error: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString()
    }));
    return response(500, { success: false, message: 'Erro interno no servidor.' });
  }
}

function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    },
    body: JSON.stringify(body),
  };
}
