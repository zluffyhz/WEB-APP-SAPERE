import React, { useState } from 'react';
import { 
  MessageSquare, 
  Settings, 
  BarChart3, 
  FileText,
  Shield,
  Users,
  Calendar
} from 'lucide-react';
import CommunicationCenter from '@/components/communications/CommunicationCenter';
import TemplateManager from '@/components/communications/TemplateManager';
import EngagementDashboard from '@/components/communications/EngagementDashboard';

type TabType = 'center' | 'templates' | 'dashboard' | 'compliance' | 'automation';

const Communication: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('center');

  const tabs = [
    {
      id: 'center' as TabType,
      name: 'Central de Mensagens',
      icon: MessageSquare,
      description: 'Envie e gerencie comunicações'
    },
    {
      id: 'templates' as TabType,
      name: 'Templates',
      icon: FileText,
      description: 'Gerencie templates personalizáveis'
    },
    {
      id: 'dashboard' as TabType,
      name: 'Engajamento',
      icon: BarChart3,
      description: 'Análise de performance'
    },
    {
      id: 'compliance' as TabType,
      name: 'Compliance',
      icon: Shield,
      description: 'LGPD e consentimentos'
    },
    {
      id: 'automation' as TabType,
      name: 'Automação',
      icon: Settings,
      description: 'Regras automáticas'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'center':
        return <CommunicationCenter />;
      case 'templates':
        return <TemplateManager />;
      case 'dashboard':
        return <EngagementDashboard />;
      case 'compliance':
        return <ComplianceManager />;
      case 'automation':
        return <AutomationManager />;
      default:
        return <CommunicationCenter />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Comunicação</h1>
              <p className="mt-1 text-sm text-gray-500">
                Módulo completo de comunicação inspirado no iClinic
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 px-3 py-1 rounded-full">
                <span className="text-sm font-medium text-green-800">
                  📱 WhatsApp Business: +55 92 99230-5850
                </span>
              </div>
              <div className="bg-blue-100 px-3 py-1 rounded-full">
                <span className="text-sm font-medium text-blue-800">
                  📧 Email: Sapere.recepcao@gmail.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm
                    ${isActive
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  <Icon
                    className={`
                      -ml-0.5 mr-2 h-5 w-5
                      ${isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'}
                    `}
                  />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderTabContent()}
      </div>
    </div>
  );
};

// Componente placeholder para Compliance
const ComplianceManager: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center mb-6">
          <Shield className="w-8 h-8 text-green-600 mr-4" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Compliance LGPD</h2>
            <p className="text-gray-600">Gerencie consentimentos e conformidade com LGPD</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-green-50 rounded-lg p-6">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-green-600">Consentimentos Ativos</p>
                <p className="text-2xl font-bold text-green-900">1,234</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-6">
            <div className="flex items-center">
              <Calendar className="w-8 h-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-yellow-600">Expiram em 30 dias</p>
                <p className="text-2xl font-bold text-yellow-900">23</p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 rounded-lg p-6">
            <div className="flex items-center">
              <Shield className="w-8 h-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-red-600">Opt-outs</p>
                <p className="text-2xl font-bold text-red-900">12</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Recursos de Compliance</h3>
          <div className="space-y-3">
            <div className="flex items-center text-blue-800">
              <Shield className="w-5 h-5 mr-3" />
              <span>Registro automático de consentimentos com IP e timestamp</span>
            </div>
            <div className="flex items-center text-blue-800">
              <Users className="w-5 h-5 mr-3" />
              <span>Sistema de opt-out automático via palavras-chave</span>
            </div>
            <div className="flex items-center text-blue-800">
              <FileText className="w-5 h-5 mr-3" />
              <span>Log completo de todas as comunicações para auditoria</span>
            </div>
            <div className="flex items-center text-blue-800">
              <Calendar className="w-5 h-5 mr-3" />
              <span>Retenção de dados configurável (padrão: 7 anos)</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Textos de Consentimento Padrão</h3>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded p-4">
              <h4 className="font-medium text-gray-900 mb-2">WhatsApp Business</h4>
              <p className="text-sm text-gray-700">
                "Autorizo o recebimento de mensagens da Sapere via WhatsApp para confirmações de consultas, lembretes e comunicados importantes relacionados ao meu tratamento. Este consentimento pode ser retirado a qualquer momento respondendo PARAR."
              </p>
            </div>
            <div className="bg-gray-50 rounded p-4">
              <h4 className="font-medium text-gray-900 mb-2">Email</h4>
              <p className="text-sm text-gray-700">
                "Autorizo o envio de emails da Sapere para relatórios terapêuticos, confirmações e informações relevantes sobre meu tratamento. Posso cancelar esta autorização a qualquer momento."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente placeholder para Automação
const AutomationManager: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Settings className="w-8 h-8 text-purple-600 mr-4" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Automação de Comunicações</h2>
              <p className="text-gray-600">Configure regras automáticas para comunicação com pacientes</p>
            </div>
          </div>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2">
            <Settings className="w-4 h-4" />
            <span>Nova Regra</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Regras Ativas</h3>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-green-900">Confirmação de Consulta</h4>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Ativa</span>
              </div>
              <p className="text-sm text-green-700 mb-2">
                Envia confirmação automática via WhatsApp após agendamento
              </p>
              <div className="text-xs text-green-600">
                <strong>Trigger:</strong> Consulta agendada<br/>
                <strong>Ação:</strong> Enviar template "confirmação" via WhatsApp
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-blue-900">Lembrete 24h</h4>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Ativa</span>
              </div>
              <p className="text-sm text-blue-700 mb-2">
                Lembrete automático 24 horas antes da consulta
              </p>
              <div className="text-xs text-blue-600">
                <strong>Trigger:</strong> 24h antes da consulta<br/>
                <strong>Ação:</strong> Enviar lembrete via WhatsApp
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-purple-900">Boas-vindas</h4>
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">Ativa</span>
              </div>
              <p className="text-sm text-purple-700 mb-2">
                Mensagem de boas-vindas para novos pacientes
              </p>
              <div className="text-xs text-purple-600">
                <strong>Trigger:</strong> Paciente cadastrado<br/>
                <strong>Ação:</strong> Enviar boas-vindas via WhatsApp
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Estatísticas de Automação</h3>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">156</p>
                  <p className="text-sm text-gray-600">Execuções hoje</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">98.5%</p>
                  <p className="text-sm text-gray-600">Taxa de sucesso</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3">Tipos de Trigger Disponíveis</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Consulta agendada</li>
                <li>• Consulta confirmada</li>
                <li>• Consulta cancelada</li>
                <li>• Paciente cadastrado</li>
                <li>• Aniversário do paciente</li>
                <li>• Follow-up vencido</li>
                <li>• Primeira consulta realizada</li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3">Ações Disponíveis</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Enviar mensagem WhatsApp</li>
                <li>• Enviar email</li>
                <li>• Agendar mensagem</li>
                <li>• Criar tarefa</li>
                <li>• Atualizar dados do paciente</li>
                <li>• Notificar equipe</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Communication;