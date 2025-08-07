-- Sistema Sapere - Schema do Banco de Dados PostgreSQL
-- Baseado no modelo iClinic para clínica de neurodivergentes
-- Sem módulos financeiros

-- Extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Enum types
CREATE TYPE user_role AS ENUM ('admin', 'therapist', 'responsible');
CREATE TYPE user_status AS ENUM ('active', 'inactive', 'pending');
CREATE TYPE appointment_status AS ENUM ('scheduled', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show', 'rescheduled');
CREATE TYPE communication_type AS ENUM ('sms', 'email', 'whatsapp', 'call');
CREATE TYPE communication_status AS ENUM ('pending', 'sent', 'delivered', 'read', 'failed', 'cancelled');
CREATE TYPE record_type AS ENUM ('initial_assessment', 'evolution', 'discharge', 'intercurrence', 'family_guidance');
CREATE TYPE attachment_type AS ENUM ('document', 'image', 'video', 'audio', 'report');

-- 1. TABELA DE USUÁRIOS
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'responsible',
    status user_status NOT NULL DEFAULT 'pending',
    phone VARCHAR(20),
    cpf VARCHAR(14) UNIQUE,
    birth_date DATE,
    address JSONB, -- {street, number, complement, neighborhood, city, state, zip_code}
    avatar_url VARCHAR(500),
    last_login_at TIMESTAMP,
    email_verified_at TIMESTAMP,
    phone_verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    updated_by UUID REFERENCES users(id)
);

-- 2. TABELA DE TERAPEUTAS
CREATE TABLE therapists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    professional_id VARCHAR(50), -- CRP, CRO, etc.
    specialties TEXT[] NOT NULL, -- Array de especialidades
    bio TEXT,
    experience_years INTEGER,
    languages TEXT[] DEFAULT ARRAY['Português'], -- Idiomas falados
    available_hours JSONB, -- Horários disponíveis por dia da semana
    consultation_duration INTEGER DEFAULT 60, -- Duração padrão em minutos
    max_daily_appointments INTEGER DEFAULT 8,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. TABELA DE PACIENTES
CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    social_name VARCHAR(255), -- Nome social
    email VARCHAR(255),
    phone VARCHAR(20),
    birth_date DATE NOT NULL,
    cpf VARCHAR(14) UNIQUE,
    rg VARCHAR(20),
    gender VARCHAR(20),
    address JSONB, -- Endereço completo
    
    -- Informações médicas
    diagnosis TEXT[],
    medications JSONB[], -- [{name, dosage, frequency, prescriber}]
    allergies TEXT[],
    special_needs TEXT,
    
    -- Informações escolares/profissionais
    school_info JSONB, -- {name, grade, teacher, observations}
    work_info JSONB, -- {occupation, company, observations}
    
    -- Responsáveis (pode ter múltiplos)
    responsible_users UUID[] DEFAULT '{}', -- Array de IDs de usuários responsáveis
    
    -- Contatos de emergência
    emergency_contacts JSONB[], -- [{name, relationship, phone, email}]
    
    -- Observações gerais
    general_notes TEXT,
    internal_notes TEXT, -- Notas internas da equipe
    
    -- Status e datas
    active BOOLEAN DEFAULT true,
    first_appointment_at TIMESTAMP,
    last_appointment_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    updated_by UUID REFERENCES users(id)
);

-- 4. TABELA DE AGENDAMENTOS
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    therapist_id UUID NOT NULL REFERENCES therapists(id) ON DELETE RESTRICT,
    
    -- Data e hora
    appointment_date TIMESTAMP NOT NULL,
    duration INTEGER DEFAULT 60, -- Duração em minutos
    timezone VARCHAR(50) DEFAULT 'America/Manaus',
    
    -- Status e confirmações
    status appointment_status DEFAULT 'scheduled',
    confirmed_by_patient BOOLEAN DEFAULT false,
    confirmed_at TIMESTAMP,
    confirmation_attempts INTEGER DEFAULT 0,
    
    -- Detalhes da consulta
    appointment_type VARCHAR(100), -- Avaliação inicial, terapia, reavaliação, etc.
    session_number INTEGER, -- Número da sessão
    notes TEXT, -- Observações do agendamento
    
    -- Reagendamento
    original_appointment_id UUID REFERENCES appointments(id),
    rescheduled_reason TEXT,
    rescheduled_at TIMESTAMP,
    rescheduled_by UUID REFERENCES users(id),
    
    -- Cancelamento
    cancelled_reason TEXT,
    cancelled_at TIMESTAMP,
    cancelled_by UUID REFERENCES users(id),
    
    -- Lembretes
    reminder_sent_at TIMESTAMP,
    reminder_count INTEGER DEFAULT 0,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    updated_by UUID REFERENCES users(id)
);

-- 5. TABELA DE PRONTUÁRIOS/REGISTROS
CREATE TABLE records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    therapist_id UUID NOT NULL REFERENCES therapists(id) ON DELETE RESTRICT,
    appointment_id UUID REFERENCES appointments(id), -- Pode estar associado a uma consulta
    
    -- Tipo e conteúdo
    record_type record_type NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    
    -- Estrutura específica para diferentes tipos
    assessment_data JSONB, -- Para avaliações iniciais
    evolution_data JSONB, -- Para evoluções
    goals JSONB[], -- Objetivos terapêuticos
    interventions TEXT[],
    
    -- Observações comportamentais
    mood VARCHAR(50),
    attention_level INTEGER, -- 1-5
    cooperation_level INTEGER, -- 1-5
    
    -- Orientações para família
    family_guidelines TEXT,
    homework TEXT, -- Atividades para casa
    
    -- Próximos passos
    next_steps TEXT,
    next_appointment_notes TEXT,
    
    -- Versionamento
    version INTEGER DEFAULT 1,
    parent_record_id UUID REFERENCES records(id),
    
    -- Status
    is_draft BOOLEAN DEFAULT false,
    reviewed_by UUID REFERENCES users(id),
    reviewed_at TIMESTAMP,
    
    -- Timestamps
    record_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    updated_by UUID REFERENCES users(id)
);

-- 6. TABELA DE ANEXOS (para prontuários)
CREATE TABLE record_attachments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    record_id UUID NOT NULL REFERENCES records(id) ON DELETE CASCADE,
    
    -- Informações do arquivo
    filename VARCHAR(255) NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    attachment_type attachment_type NOT NULL,
    
    -- Metadados
    title VARCHAR(255),
    description TEXT,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    uploaded_by UUID REFERENCES users(id)
);

-- 7. TABELA DE COMUNICAÇÕES
CREATE TABLE communications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Destinatário
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL, -- Usuário que enviou/recebeu
    
    -- Tipo e canal
    type communication_type NOT NULL,
    status communication_status DEFAULT 'pending',
    
    -- Conteúdo
    subject VARCHAR(255),
    message TEXT NOT NULL,
    
    -- Destinatário específico
    to_phone VARCHAR(20),
    to_email VARCHAR(255),
    
    -- Metadados do envio
    provider VARCHAR(50), -- Twilio, SendGrid, etc.
    provider_id VARCHAR(255), -- ID do provedor
    provider_response JSONB, -- Resposta completa do provedor
    
    -- Tentativas
    attempts INTEGER DEFAULT 0,
    max_attempts INTEGER DEFAULT 3,
    next_attempt_at TIMESTAMP,
    
    -- Agendamento
    scheduled_for TIMESTAMP,
    sent_at TIMESTAMP,
    delivered_at TIMESTAMP,
    read_at TIMESTAMP,
    failed_at TIMESTAMP,
    
    -- Erro
    error_message TEXT,
    error_code VARCHAR(50),
    
    -- Relacionamento com agendamento
    appointment_id UUID REFERENCES appointments(id) ON DELETE SET NULL,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id)
);

-- 8. TABELA DE CONFIGURAÇÕES DA CLÍNICA
CREATE TABLE clinic_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Informações básicas
    clinic_name VARCHAR(255) DEFAULT 'Sapere - Clínica de Neurodivergentes',
    clinic_phone VARCHAR(20) DEFAULT '+55 92 99230-5850',
    clinic_email VARCHAR(255) DEFAULT 'Sapere.recepcao@gmail.com',
    clinic_whatsapp VARCHAR(20) DEFAULT '+55 92 99230-5850',
    
    -- Endereço
    address JSONB DEFAULT '{
        "street": "",
        "number": "",
        "complement": "",
        "neighborhood": "",
        "city": "Manaus",
        "state": "AM",
        "zip_code": "",
        "country": "Brasil"
    }',
    
    -- Configurações de funcionamento
    business_hours JSONB DEFAULT '{
        "monday": {"open": "08:00", "close": "18:00", "active": true},
        "tuesday": {"open": "08:00", "close": "18:00", "active": true},
        "wednesday": {"open": "08:00", "close": "18:00", "active": true},
        "thursday": {"open": "08:00", "close": "18:00", "active": true},
        "friday": {"open": "08:00", "close": "18:00", "active": true},
        "saturday": {"open": "08:00", "close": "12:00", "active": false},
        "sunday": {"open": "08:00", "close": "12:00", "active": false}
    }',
    
    -- Configurações de agendamento
    appointment_settings JSONB DEFAULT '{
        "default_duration": 60,
        "min_advance_booking": 24,
        "max_advance_booking": 2160,
        "allow_weekend_booking": false,
        "cancellation_deadline": 24
    }',
    
    -- Configurações de comunicação
    communication_settings JSONB DEFAULT '{
        "reminder_hours_before": [24, 2],
        "whatsapp_enabled": true,
        "sms_enabled": true,
        "email_enabled": true,
        "auto_confirm_enabled": false
    }',
    
    -- Configurações de prontuário
    record_settings JSONB DEFAULT '{
        "require_review": true,
        "auto_backup": true,
        "retention_days": 2555
    }',
    
    -- Textos padrão
    default_messages JSONB DEFAULT '{
        "appointment_confirmation": "Olá! Sua consulta na Sapere está agendada para {date} às {time}. Confirme respondendo SIM.",
        "appointment_reminder": "Lembrete: Você tem consulta na Sapere amanhã às {time}. Dúvidas: (92) 99230-5850",
        "appointment_cancelled": "Sua consulta na Sapere foi cancelada. Entre em contato para reagendar: (92) 99230-5850"
    }',
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_by UUID REFERENCES users(id)
);

-- 9. TABELA DE LOG DE ATIVIDADES
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    
    -- Ação realizada
    action VARCHAR(100) NOT NULL, -- create, update, delete, login, logout, etc.
    resource_type VARCHAR(50) NOT NULL, -- appointment, patient, record, etc.
    resource_id UUID,
    
    -- Detalhes da mudança
    old_values JSONB,
    new_values JSONB,
    
    -- Contexto
    ip_address INET,
    user_agent TEXT,
    
    -- Timestamp
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);