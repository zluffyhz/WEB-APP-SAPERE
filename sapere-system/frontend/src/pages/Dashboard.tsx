import React from 'react';
import DashboardStats from '@/components/dashboard/DashboardStats';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-sapere-brown">Dashboard Administrativo</h1>
        <p className="text-gray-600 mt-2">Visão geral e métricas da clínica Sapere</p>
      </div>

      {/* Cards de Resumo Estatístico */}
      <DashboardStats />

      {/* Seção de Pacientes do Dia e Atividades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg border-2 border-sapere-orange p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-sapere-brown flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Próximas Sessões</span>
            </h3>
            <span className="bg-sapere-orange text-white text-xs px-2 py-1 rounded-full font-medium">
              Hoje
            </span>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-sapere-orange/20 hover:shadow-md transition-shadow">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-sapere-orange flex items-center justify-center shadow-lg">
                  <span className="text-white text-sm font-bold">AM</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-sapere-brown">
                  Ana Maria Silva
                </p>
                <p className="text-xs text-gray-600 flex items-center space-x-1">
                  <span>👨‍⚕️ Dr. João Santos</span>
                  <span>•</span>
                  <span className="font-medium">14:00 - 15:00</span>
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                    Confirmado
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-sapere-yellow/30 hover:shadow-md transition-shadow">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-sapere-yellow flex items-center justify-center shadow-lg">
                  <span className="text-sapere-brown text-sm font-bold">PC</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-sapere-brown">
                  Pedro Costa
                </p>
                <p className="text-xs text-gray-600 flex items-center space-x-1">
                  <span>👩‍⚕️ Dra. Maria Oliveira</span>
                  <span>•</span>
                  <span className="font-medium">15:30 - 16:30</span>
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded-full">
                    Aguardando
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 hover:shadow-md transition-shadow">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center shadow-lg">
                  <span className="text-white text-sm font-bold">LS</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-sapere-brown">
                  Lucas Santos
                </p>
                <p className="text-xs text-gray-600 flex items-center space-x-1">
                  <span>👨‍⚕️ Dr. Carlos Lima</span>
                  <span>•</span>
                  <span className="font-medium">16:00 - 17:00</span>
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">
                    Primeira consulta
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-sapere-orange p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-sapere-brown flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM9 7H4l5-5v5zm0 10v-5a2 2 0 012-2h5" />
              </svg>
              <span>Atividades Recentes</span>
            </h3>
            <button className="text-sapere-orange hover:text-sapere-brown text-sm font-medium">
              Ver todas
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex-shrink-0">
                <div className="h-3 w-3 bg-sapere-orange rounded-full mt-2 shadow-sm"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-sapere-brown">
                  <span className="font-semibold">Novo paciente</span> cadastrado: 
                  <span className="font-medium text-sapere-orange"> Carlos Mendes</span>
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <p className="text-xs text-gray-500">2 horas atrás</p>
                  <span className="text-xs text-gray-300">•</span>
                  <span className="text-xs text-green-600 font-medium">Admin</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex-shrink-0">
                <div className="h-3 w-3 bg-sapere-whatsapp rounded-full mt-2 shadow-sm"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-sapere-brown">
                  <span className="font-semibold">Sessão finalizada</span> com 
                  <span className="font-medium text-sapere-orange"> Ana Silva</span>
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <p className="text-xs text-gray-500">4 horas atrás</p>
                  <span className="text-xs text-gray-300">•</span>
                  <span className="text-xs text-blue-600 font-medium">Dr. João Santos</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex-shrink-0">
                <div className="h-3 w-3 bg-sapere-yellow rounded-full mt-2 shadow-sm"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-sapere-brown">
                  <span className="font-semibold">Novo agendamento</span> marcado para 
                  <span className="font-medium text-sapere-orange"> amanhã</span>
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <p className="text-xs text-gray-500">6 horas atrás</p>
                  <span className="text-xs text-gray-300">•</span>
                  <span className="text-xs text-purple-600 font-medium">Recepção</span>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex-shrink-0">
                <div className="h-3 w-3 bg-blue-500 rounded-full mt-2 shadow-sm"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-sapere-brown">
                  <span className="font-semibold">Lembrete enviado</span> via WhatsApp para 
                  <span className="font-medium text-sapere-orange"> 5 pacientes</span>
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <p className="text-xs text-gray-500">1 dia atrás</p>
                  <span className="text-xs text-gray-300">•</span>
                  <span className="text-xs text-green-600 font-medium">Sistema automático</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;