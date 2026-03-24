import { handler } from '../src/index.mjs';

// Mock das dependências
jest.unstable_mockModule('../src/dbClient.mjs', () => ({
  getClienteByCpf: jest.fn(),
}));

jest.unstable_mockModule('../src/jwtGenerator.mjs', () => ({
  generateToken: jest.fn(),
}));

describe('Lambda Handler', () => {
  let getClienteByCpf, generateToken;

  beforeEach(async () => {
    const dbModule = await import('../src/dbClient.mjs');
    const jwtModule = await import('../src/jwtGenerator.mjs');
    getClienteByCpf = dbModule.getClienteByCpf;
    generateToken = jwtModule.generateToken;
  });

  test('deve retornar 400 quando CPF não é enviado', async () => {
    const result = await handler({ body: JSON.stringify({}) });
    expect(result.statusCode).toBe(400);
    const body = JSON.parse(result.body);
    expect(body.success).toBe(false);
  });

  test('deve retornar 400 para CPF inválido', async () => {
    const result = await handler({ body: JSON.stringify({ cpf: '11111111111' }) });
    expect(result.statusCode).toBe(400);
    const body = JSON.parse(result.body);
    expect(body.message).toContain('inválido');
  });
});
