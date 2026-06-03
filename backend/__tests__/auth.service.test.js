/**
 * Testes Unitários — auth.service.js
 */

// Mocks antes de qualquer require
jest.mock('../src/repositories/usuario.repository');
jest.mock('../src/repositories/paciente.repository');
jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));
jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
}));

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const usuarioRepo = require('../src/repositories/usuario.repository');
const pacienteRepo = require('../src/repositories/paciente.repository');
const authService = require('../src/services/auth.service');

describe('authService.registrar', () => {
  beforeEach(() => jest.clearAllMocks());

  it('deve lançar erro 400 quando campos obrigatórios estão ausentes', async () => {
    await expect(authService.registrar({ nome: 'Ana' }))
      .rejects.toMatchObject({ status: 400 });
  });

  it('deve lançar erro 409 quando CPF já está cadastrado', async () => {
    usuarioRepo.buscarPorCpf.mockResolvedValue({ id: 1 });
    await expect(authService.registrar({
      cpf: '12345678900', nome: 'Ana', email: 'ana@teste.com', senha: '123'
    })).rejects.toMatchObject({ status: 409, message: 'CPF já cadastrado no sistema' });
  });

  it('deve lançar erro 409 quando e-mail já está cadastrado', async () => {
    usuarioRepo.buscarPorCpf.mockResolvedValue(null);
    usuarioRepo.buscarPorEmail.mockResolvedValue({ id: 2 });
    await expect(authService.registrar({
      cpf: '99988877766', nome: 'Ana', email: 'ana@teste.com', senha: '123'
    })).rejects.toMatchObject({ status: 409, message: 'E-mail já cadastrado no sistema' });
  });

  it('deve criar usuário, fazer hash da senha e registrar como paciente', async () => {
    usuarioRepo.buscarPorCpf.mockResolvedValue(null);
    usuarioRepo.buscarPorEmail.mockResolvedValue(null);
    bcrypt.hash.mockResolvedValue('hash_seguro');
    usuarioRepo.criar.mockResolvedValue({ id: 3, nome: 'Ana', perfil: 'paciente' });
    pacienteRepo.criar.mockResolvedValue({});

    const resultado = await authService.registrar({
      cpf: '11122233344', nome: 'Ana', email: 'novo@teste.com', senha: '123'
    });

    expect(bcrypt.hash).toHaveBeenCalledWith('123', 10);
    expect(pacienteRepo.criar).toHaveBeenCalled();
    expect(resultado).toHaveProperty('id', 3);
  });
});

describe('authService.login', () => {
  beforeEach(() => jest.clearAllMocks());

  it('deve lançar erro 401 quando usuário não existe', async () => {
    usuarioRepo.buscarPorEmail.mockResolvedValue(null);
    await expect(authService.login('naoexiste@mail.com', '123'))
      .rejects.toMatchObject({ status: 401 });
  });

  it('deve lançar erro 401 quando senha está incorreta', async () => {
    usuarioRepo.buscarPorEmail.mockResolvedValue({ senha_hash: 'hash' });
    bcrypt.compare.mockResolvedValue(false);
    await expect(authService.login('user@mail.com', 'errada'))
      .rejects.toMatchObject({ status: 401 });
  });

  it('deve retornar token JWT e dados do usuário em caso de sucesso', async () => {
    const usuario = { id: 1, nome: 'Ana', email: 'ana@mail.com', perfil: 'paciente', senha_hash: 'hash' };
    usuarioRepo.buscarPorEmail.mockResolvedValue(usuario);
    bcrypt.compare.mockResolvedValue(true);
    jwt.sign.mockReturnValue('token_jwt_mockado');

    const resultado = await authService.login('ana@mail.com', 'correta');

    expect(resultado).toHaveProperty('token', 'token_jwt_mockado');
    expect(resultado.usuario).toMatchObject({ id: 1, nome: 'Ana' });
    expect(resultado.usuario).not.toHaveProperty('senha_hash');
  });
});
