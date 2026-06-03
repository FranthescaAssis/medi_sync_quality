/**
 * Testes Unitários — consulta.service.js
 * Funções exportadas: agendar, cancelar, reagendar, listarHistorico
 */

jest.mock('../src/repositories/consulta.repository');
jest.mock('../src/repositories/profissional.repository');
jest.mock('../src/repositories/notificacao.repository');

const consultaRepo = require('../src/repositories/consulta.repository');
const profissionalRepo = require('../src/repositories/profissional.repository');
const notificacaoRepo = require('../src/repositories/notificacao.repository');
const consultaService = require('../src/services/consulta.service');

// Data futura para os testes de agendamento
const dataFutura = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();

describe('consultaService.agendar', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock padrão para o alerta de disponibilidade (RN-003)
    profissionalRepo.buscarCapacidadeMensal.mockResolvedValue(20);
    consultaRepo.contarVagasDisponiveisMes.mockResolvedValue(10);
    notificacaoRepo.criar.mockResolvedValue({});
  });

  it('deve lançar erro 400 quando especialidade está ausente', async () => {
    await expect(consultaService.agendar({
      paciente_id: 1, profissional_id: 2, data_hora: dataFutura
    })).rejects.toMatchObject({ status: 400 });
  });

  it('deve lançar erro 400 quando data está no passado', async () => {
    await expect(consultaService.agendar({
      paciente_id: 1, profissional_id: 2,
      data_hora: '2020-01-01T10:00:00', especialidade: 'Cardiologia'
    })).rejects.toMatchObject({ status: 400 });
  });

  it('deve lançar erro 409 quando já existe consulta na especialidade no mês', async () => {
    consultaRepo.contarPorEspecialidadeNoMes.mockResolvedValue(1);
    await expect(consultaService.agendar({
      paciente_id: 1, profissional_id: 2, data_hora: dataFutura, especialidade: 'Cardiologia'
    })).rejects.toMatchObject({ status: 409 });
  });

  it('deve lançar erro 409 quando há conflito de horário do profissional', async () => {
    consultaRepo.contarPorEspecialidadeNoMes.mockResolvedValue(0);
    consultaRepo.verificarConflito.mockResolvedValue(true);
    await expect(consultaService.agendar({
      paciente_id: 1, profissional_id: 2, data_hora: dataFutura, especialidade: 'Cardiologia'
    })).rejects.toMatchObject({ status: 409 });
  });

  it('deve criar e retornar a consulta agendada com sucesso', async () => {
    consultaRepo.contarPorEspecialidadeNoMes.mockResolvedValue(0);
    consultaRepo.verificarConflito.mockResolvedValue(false);
    consultaRepo.criar.mockResolvedValue({ id: 10, status: 'agendada' });

    const resultado = await consultaService.agendar({
      paciente_id: 1, profissional_id: 2, data_hora: dataFutura, especialidade: 'Cardiologia'
    });

    expect(consultaRepo.criar).toHaveBeenCalled();
    expect(resultado).toHaveProperty('id', 10);
  });
});

describe('consultaService.cancelar', () => {
  beforeEach(() => jest.clearAllMocks());

  it('deve lançar erro 404 quando consulta não existe', async () => {
    consultaRepo.buscarPorId.mockResolvedValue(null);
    await expect(consultaService.cancelar(999, 1))
      .rejects.toMatchObject({ status: 404 });
  });

  it('deve lançar erro 400 quando consulta já está cancelada', async () => {
    consultaRepo.buscarPorId.mockResolvedValue({ id: 1, status: 'cancelada' });
    await expect(consultaService.cancelar(1, 1))
      .rejects.toMatchObject({ status: 400 });
  });

  it('deve lançar erro 400 quando faltam menos de 24h para a consulta', async () => {
    const amanhaProximo = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
    consultaRepo.buscarPorId.mockResolvedValue({
      id: 1, status: 'agendada', data_hora: amanhaProximo
    });
    await expect(consultaService.cancelar(1, 1))
      .rejects.toMatchObject({ status: 400 });
  });
});

describe('consultaService.listarHistorico', () => {
  it('deve retornar lista de consultas do paciente', async () => {
    consultaRepo.listarPorPaciente.mockResolvedValue([
      { id: 1, status: 'agendada' },
      { id: 2, status: 'realizada' }
    ]);
    const lista = await consultaService.listarHistorico(1);
    expect(lista).toHaveLength(2);
  });

  it('deve retornar lista vazia quando não há consultas', async () => {
    consultaRepo.listarPorPaciente.mockResolvedValue([]);
    const lista = await consultaService.listarHistorico(99);
    expect(lista).toEqual([]);
  });
});
