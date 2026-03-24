import { validateCPF } from '../src/cpfValidator.mjs';

describe('validateCPF', () => {
  test('deve aceitar CPF válido', () => {
    expect(validateCPF('52998224725')).toBe(true);
  });

  test('deve aceitar CPF válido com formatação', () => {
    expect(validateCPF('529.982.247-25')).toBe(true);
  });

  test('deve rejeitar CPF com dígitos iguais', () => {
    expect(validateCPF('11111111111')).toBe(false);
    expect(validateCPF('00000000000')).toBe(false);
  });

  test('deve rejeitar CPF com tamanho errado', () => {
    expect(validateCPF('1234567890')).toBe(false);
    expect(validateCPF('123456789012')).toBe(false);
  });

  test('deve rejeitar CPF com dígito verificador inválido', () => {
    expect(validateCPF('52998224726')).toBe(false);
  });

  test('deve rejeitar string vazia', () => {
    expect(validateCPF('')).toBe(false);
  });
});
