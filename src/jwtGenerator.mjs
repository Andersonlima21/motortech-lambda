import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';

/**
 * Gera um token JWT compatível com tymon/jwt-auth do Laravel.
 * Usa HS256 com o mesmo JWT_SECRET compartilhado.
 * @param {object} cliente - { id, nome, cpf_cnpj }
 * @returns {string} JWT token
 */
export function generateToken(cliente) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET não configurado.');
  }

  const ttlMinutes = parseInt(process.env.JWT_TTL || '60');
  const now = Math.floor(Date.now() / 1000);

  const payload = {
    iss: process.env.APP_URL || 'motortech-lambda',
    iat: now,
    exp: now + (ttlMinutes * 60),
    nbf: now,
    jti: randomUUID(),
    sub: String(cliente.id),
    auth_type: 'cpf',
    cliente_nome: cliente.nome,
  };

  return jwt.sign(payload, secret, { algorithm: 'HS256' });
}
