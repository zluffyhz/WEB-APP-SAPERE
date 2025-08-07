import React from 'react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h3 className="text-lg font-semibold mb-4">Agendamento</h3>
        <p className="text-gray-500 mb-4">Componente em desenvolvimento...</p>
        <button 
          onClick={onClose}
          className="bg-sapere-blue-600 text-white px-4 py-2 rounded hover:bg-sapere-blue-700"
        >
          Fechar
        </button>
      </div>
    </div>
  );
};

export default AppointmentModal;