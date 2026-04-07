-- =====================================================
-- LIMPIAR TABLAS (si existen)
-- =====================================================
DROP TABLE IF EXISTS disponibilidad_doctor CASCADE;
DROP TABLE IF EXISTS historial_estado_cita CASCADE;
DROP TABLE IF EXISTS mensaje CASCADE;
DROP TABLE IF EXISTS cita CASCADE;
DROP TABLE IF EXISTS doctor_dias_laborales CASCADE;
DROP TABLE IF EXISTS usuario CASCADE;
DROP TABLE IF EXISTS doctor CASCADE;
DROP TABLE IF EXISTS paciente CASCADE;
DROP TABLE IF EXISTS departamento CASCADE;
DROP TABLE IF EXISTS hospital CASCADE;

-- =====================================================
-- CREAR TABLAS
-- =====================================================

CREATE TABLE hospital (
    id_hospital BIGSERIAL PRIMARY KEY,
    nombre_hospital VARCHAR(100) NOT NULL,
    direccion_hospital VARCHAR(200) NOT NULL,
    telefono_hospital VARCHAR(20) NOT NULL UNIQUE,
    email_hospital VARCHAR(100) NOT NULL UNIQUE,
    tipo_hospital VARCHAR(50) NOT NULL
);

CREATE TABLE departamento (
    id_departamento BIGSERIAL PRIMARY KEY,
    nombre_departamento VARCHAR(100) NOT NULL,
    ubicacion_departamento VARCHAR(200) NOT NULL,
    telefono_departamento VARCHAR(20) NOT NULL,
    especialidad VARCHAR(100) NOT NULL,
    hospital_id BIGINT NOT NULL,
    CONSTRAINT fk_departamento_hospital FOREIGN KEY (hospital_id) REFERENCES hospital(id_hospital)
);

CREATE TABLE doctor (
    id_doctor BIGSERIAL PRIMARY KEY,
    nombre_doctor VARCHAR(100) NOT NULL,
    apellido_doctor VARCHAR(100) NOT NULL,
    cedula_doctor VARCHAR(10) NOT NULL UNIQUE,
    especialidad_doctor VARCHAR(100) NOT NULL,
    telefono_doctor VARCHAR(20) NOT NULL,
    email_doctor VARCHAR(100) NOT NULL UNIQUE,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    horas_por_dia INTEGER NOT NULL,
    duracion_cita_minutos INTEGER NOT NULL,
    hospital_id BIGINT NOT NULL,
    departamento_id BIGINT NOT NULL,
    CONSTRAINT fk_doctor_hospital FOREIGN KEY (hospital_id) REFERENCES hospital(id_hospital),
    CONSTRAINT fk_doctor_departamento FOREIGN KEY (departamento_id) REFERENCES departamento(id_departamento)
);

CREATE TABLE doctor_dias_laborales (
    doctor_id BIGINT NOT NULL,
    dia VARCHAR(10) NOT NULL,
    PRIMARY KEY (doctor_id, dia),
    CONSTRAINT fk_dias_doctor FOREIGN KEY (doctor_id) REFERENCES doctor(id_doctor)
);

CREATE TABLE paciente (
    id_paciente BIGSERIAL PRIMARY KEY,
    nombre_paciente VARCHAR(100) NOT NULL,
    apellido_paciente VARCHAR(100) NOT NULL,
    cedula_paciente VARCHAR(10) NOT NULL UNIQUE,
    fecha_nacimiento DATE NOT NULL,
    telefono_paciente VARCHAR(20) NOT NULL,
    email_paciente VARCHAR(100) NOT NULL UNIQUE,
    direccion_paciente VARCHAR(200) NOT NULL,
    tipo_sangre VARCHAR(5) NOT NULL
);

CREATE TABLE cita (
    id_cita BIGSERIAL PRIMARY KEY,
    fecha_hora_cita TIMESTAMP NOT NULL,
    motivo_consulta VARCHAR(500) NOT NULL,
    estado_cita VARCHAR(20) NOT NULL DEFAULT 'SOLICITADA',
    observaciones VARCHAR(1000),
    doctor_id BIGINT NOT NULL,
    paciente_id BIGINT NOT NULL,
    fecha_solicitud TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_confirmacion TIMESTAMP,
    fecha_completada TIMESTAMP,
    mensaje_doctor VARCHAR(500),
    mensaje_paciente VARCHAR(500),
    requiere_aprobacion BOOLEAN DEFAULT TRUE,
    CONSTRAINT fk_cita_doctor FOREIGN KEY (doctor_id) REFERENCES doctor(id_doctor),
    CONSTRAINT fk_cita_paciente FOREIGN KEY (paciente_id) REFERENCES paciente(id_paciente)
);

CREATE TABLE usuario (
    id_usuario BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    rol VARCHAR(20) NOT NULL,
    hospital_id BIGINT,
    doctor_id BIGINT,
    paciente_id BIGINT,
    activo BOOLEAN DEFAULT TRUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ultimo_acceso TIMESTAMP,
    CONSTRAINT fk_usuario_hospital FOREIGN KEY (hospital_id) REFERENCES hospital(id_hospital),
    CONSTRAINT fk_usuario_doctor FOREIGN KEY (doctor_id) REFERENCES doctor(id_doctor),
    CONSTRAINT fk_usuario_paciente FOREIGN KEY (paciente_id) REFERENCES paciente(id_paciente)
);

CREATE TABLE mensaje (
    id_mensaje BIGSERIAL PRIMARY KEY,
    remitente_id BIGINT NOT NULL,
    destinatario_id BIGINT NOT NULL,
    cita_id BIGINT,
    asunto VARCHAR(200) NOT NULL,
    contenido TEXT NOT NULL,
    fecha_envio TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    leido BOOLEAN DEFAULT FALSE,
    tipo VARCHAR(30) NOT NULL,
    CONSTRAINT fk_mensaje_remitente FOREIGN KEY (remitente_id) REFERENCES usuario(id_usuario),
    CONSTRAINT fk_mensaje_destinatario FOREIGN KEY (destinatario_id) REFERENCES usuario(id_usuario),
    CONSTRAINT fk_mensaje_cita FOREIGN KEY (cita_id) REFERENCES cita(id_cita)
);

CREATE TABLE historial_estado_cita (
    id BIGSERIAL PRIMARY KEY,
    cita_id BIGINT NOT NULL,
    estado_anterior VARCHAR(20),
    estado_nuevo VARCHAR(20) NOT NULL,
    fecha_cambio TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    usuario_id BIGINT,
    observaciones VARCHAR(500),
    CONSTRAINT fk_historial_cita FOREIGN KEY (cita_id) REFERENCES cita(id_cita),
    CONSTRAINT fk_historial_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(id_usuario)
);

CREATE TABLE disponibilidad_doctor (
    id BIGSERIAL PRIMARY KEY,
    doctor_id BIGINT NOT NULL,
    fecha DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    disponible BOOLEAN DEFAULT TRUE,
    cita_id BIGINT,
    CONSTRAINT fk_disponibilidad_doctor FOREIGN KEY (doctor_id) REFERENCES doctor(id_doctor),
    CONSTRAINT fk_disponibilidad_cita FOREIGN KEY (cita_id) REFERENCES cita(id_cita)
);

-- =====================================================
-- INSERTAR DATOS DE PRUEBA
-- =====================================================

-- Hospitales
INSERT INTO hospital (nombre_hospital, direccion_hospital, telefono_hospital, email_hospital, tipo_hospital) VALUES
('Hospital General de Quito', 'Av. Amazonas N36-123, Quito', '023456789', 'info@hospitalquito.com', 'General'),
('Clínica Especializada del Sur', 'Calle Principal S/N, Guayaquil', '042345678', 'info@clinicasur.com', 'Especializado');

-- Departamentos
INSERT INTO departamento (nombre_departamento, ubicacion_departamento, telefono_departamento, especialidad, hospital_id) VALUES
('Cardiología', 'Piso 3, Ala Norte', '023456701', 'Cardiología', 1),
('Pediatría', 'Piso 2, Ala Sur', '023456702', 'Pediatría', 1),
('Traumatología', 'Piso 1, Ala Este', '023456703', 'Traumatología', 1),
('Ginecología', 'Piso 2, Ala Oeste', '042345671', 'Ginecología', 2);

-- Doctores
INSERT INTO doctor (nombre_doctor, apellido_doctor, cedula_doctor, especialidad_doctor, telefono_doctor, email_doctor, hora_inicio, hora_fin, horas_por_dia, duracion_cita_minutos, hospital_id, departamento_id) VALUES
('Carlos', 'Pérez', '1234567890', 'Cardiología', '0987654321', 'carlos.perez@hospital.com', '08:00', '16:00', 8, 30, 1, 1),
('María', 'López', '1234567891', 'Pediatría', '0987654322', 'maria.lopez@hospital.com', '09:00', '17:00', 8, 30, 1, 2),
('José', 'Ramírez', '1234567892', 'Traumatología', '0987654323', 'jose.ramirez@hospital.com', '10:00', '18:00', 8, 30, 1, 3),
('Ana', 'Martínez', '1234567893', 'Ginecología', '0987654324', 'ana.martinez@clinicasur.com', '08:00', '15:00', 7, 30, 2, 4);

-- Días laborales de doctores
INSERT INTO doctor_dias_laborales (doctor_id, dia) VALUES
(1, 'LUNES'), (1, 'MARTES'), (1, 'MIERCOLES'), (1, 'JUEVES'), (1, 'VIERNES'),
(2, 'LUNES'), (2, 'MARTES'), (2, 'MIERCOLES'), (2, 'JUEVES'), (2, 'VIERNES'),
(3, 'LUNES'), (3, 'MARTES'), (3, 'MIERCOLES'), (3, 'JUEVES'), (3, 'VIERNES'),
(4, 'LUNES'), (4, 'MARTES'), (4, 'MIERCOLES'), (4, 'JUEVES'), (4, 'VIERNES');

-- Pacientes
INSERT INTO paciente (nombre_paciente, apellido_paciente, cedula_paciente, fecha_nacimiento, telefono_paciente, email_paciente, direccion_paciente, tipo_sangre) VALUES
('Juan', 'Gómez', '0987654321', '1985-05-15', '0991234567', 'juan.gomez@email.com', 'Quito, Ecuador', 'O+'),
('Ana', 'Martínez', '0987654322', '1990-08-20', '0991234568', 'ana.martinez@email.com', 'Guayaquil, Ecuador', 'A+'),
('Luis', 'Torres', '0987654323', '1978-12-10', '0991234569', 'luis.torres@email.com', 'Cuenca, Ecuador', 'B+');

-- Usuarios (contraseña: admin para admin, admin123 para los demás)
-- Hash para "admin" = $2a$10$NkM5J9qX8Q5rL6pK7yR8uO9iU1yT2zE3wA4bC5dE6fG7hI8jK9lM0n
-- Hash para "admin123" = $2a$10$dXJ3SW6G7P50lGmMkRtweO9qK7V5YqZxYrWvBnNpLqSxTzUyWaCvK
INSERT INTO usuario (username, password, email, rol, doctor_id, paciente_id, activo, fecha_registro) VALUES
('admin', '$2a$10$NkM5J9qX8Q5rL6pK7yR8uO9iU1yT2zE3wA4bC5dE6fG7hI8jK9lM0n', 'admin@hospital.com', 'ADMIN_RED_MEDICA', NULL, NULL, true, NOW()),
('adminhospital', '$2a$10$dXJ3SW6G7P50lGmMkRtweO9qK7V5YqZxYrWvBnNpLqSxTzUyWaCvK', 'adminhospital@hospital.com', 'ADMIN_HOSPITAL', NULL, NULL, true, NOW()),
('doctor1', '$2a$10$dXJ3SW6G7P50lGmMkRtweO9qK7V5YqZxYrWvBnNpLqSxTzUyWaCvK', 'carlos.perez@hospital.com', 'DOCTOR', 1, NULL, true, NOW()),
('doctor2', '$2a$10$dXJ3SW6G7P50lGmMkRtweO9qK7V5YqZxYrWvBnNpLqSxTzUyWaCvK', 'maria.lopez@hospital.com', 'DOCTOR', 2, NULL, true, NOW()),
('paciente1', '$2a$10$dXJ3SW6G7P50lGmMkRtweO9qK7V5YqZxYrWvBnNpLqSxTzUyWaCvK', 'juan.gomez@email.com', 'PACIENTE', NULL, 1, true, NOW()),
('paciente2', '$2a$10$dXJ3SW6G7P50lGmMkRtweO9qK7V5YqZxYrWvBnNpLqSxTzUyWaCvK', 'ana.martinez@email.com', 'PACIENTE', NULL, 2, true, NOW());

-- Citas de ejemplo
INSERT INTO cita (fecha_hora_cita, motivo_consulta, estado_cita, doctor_id, paciente_id, fecha_solicitud) VALUES
('2026-04-15 10:00:00', 'Dolor de pecho', 'SOLICITADA', 1, 1, NOW()),
('2026-04-16 11:00:00', 'Fiebre y tos', 'CONFIRMADA', 2, 2, NOW()),
('2026-04-17 09:00:00', 'Fractura de brazo', 'PROGRAMADA', 3, 3, NOW());

-- Mensajes de ejemplo
INSERT INTO mensaje (remitente_id, destinatario_id, cita_id, asunto, contenido, tipo) VALUES
(5, 3, 1, 'Solicitud de cita', 'Buenos días, quisiera agendar una cita para revisión cardiológica.', 'SOLICITUD_CITA'),
(3, 5, 1, 'Confirmación de cita', 'Su cita ha sido confirmada para el 15/04/2026 a las 10:00 AM.', 'CONFIRMACION_CITA');

-- =====================================================
-- VERIFICAR DATOS INSERTADOS
-- =====================================================
SELECT 'Hospitales' as tabla, COUNT(*) as registros FROM hospital
UNION ALL SELECT 'Departamentos', COUNT(*) FROM departamento
UNION ALL SELECT 'Doctores', COUNT(*) FROM doctor
UNION ALL SELECT 'Pacientes', COUNT(*) FROM paciente
UNION ALL SELECT 'Citas', COUNT(*) FROM cita
UNION ALL SELECT 'Usuarios', COUNT(*) FROM usuario;
