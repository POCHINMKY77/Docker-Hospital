import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

// Auth
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

// Admin Red
import { AdminRedLayoutComponent } from './features/admin-red/admin-red-layout/admin-red-layout.component';
import { DashboardAdminRedComponent } from './features/admin-red/dashboard-admin-red/dashboard-admin-red.component';
import { HospitalesComponent } from './features/admin-red/hospitales/hospitales.component';
import { RegistrosAdminRedComponent } from './features/admin-red/registros-admin-red/registros-admin-red.component';

// Admin Hospital
import { AdminHospitalLayoutComponent } from './features/admin-hospital/admin-hospital-layout/admin-hospital-layout.component';
import { DashboardAdminHospitalComponent } from './features/admin-hospital/dashboard-admin-hospital/dashboard-admin-hospital.component';
import { DepartamentosComponent } from './features/admin-hospital/departamentos/departamentos.component';
import { DoctoresComponent } from './features/admin-hospital/doctores/doctores.component';
import { PacientesComponent } from './features/admin-hospital/pacientes/pacientes.component';
import { RegistrosAdminHospitalComponent } from './features/admin-hospital/registros-admin-hospital/registros-admin-hospital.component';

// Doctor
import { DoctorLayoutComponent } from './features/doctor/doctor-layout/doctor-layout.component';
import { DashboardDoctorComponent } from './features/doctor/dashboard-doctor/dashboard-doctor.component';
import { PacientesDoctorComponent } from './features/doctor/pacientes-doctor/pacientes-doctor.component';
import { CitasDoctorComponent } from './features/doctor/citas-doctor/citas-doctor.component';
import { MensajesDoctorComponent } from './features/doctor/mensajes-doctor/mensajes-doctor.component';
import { HistorialDoctorComponent } from './features/doctor/historial-doctor/historial-doctor.component';

// Paciente
import { PacienteLayoutComponent } from './features/paciente/paciente-layout/paciente-layout.component';
import { DashboardPacienteComponent } from './features/paciente/dashboard-paciente/dashboard-paciente.component';
import { SolicitarCitaComponent } from './features/paciente/solicitar-cita/solicitar-cita.component';
import { MisCitasComponent } from './features/paciente/mis-citas/mis-citas.component';
import { PerfilPacienteComponent } from './features/paciente/perfil-paciente/perfil-paciente.component';

// Usuarios (solo administradores)
import { UsuariosComponent } from './features/usuarios/usuarios.component';

// Citas compartidas (solo para admin y doctor)
import { CitasComponent } from './features/citas/citas.component';

export const routes: Routes = [
  // Auth - Públicas
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  // =====================================================
  // ADMINISTRADOR RED MÉDICA
  // =====================================================
  {
    path: 'admin-red',
    component: AdminRedLayoutComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN_RED_MEDICA'] },
    children: [
      { path: 'dashboard', component: DashboardAdminRedComponent },
      { path: 'hospitales', component: HospitalesComponent },
      { path: 'registros', component: RegistrosAdminRedComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // =====================================================
  // ADMINISTRADOR HOSPITAL
  // =====================================================
  {
    path: 'admin-hospital',
    component: AdminHospitalLayoutComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN_HOSPITAL'] },
    children: [
      { path: 'dashboard', component: DashboardAdminHospitalComponent },
      { path: 'departamentos', component: DepartamentosComponent },
      { path: 'doctores', component: DoctoresComponent },
      { path: 'pacientes', component: PacientesComponent },
      { path: 'registros', component: RegistrosAdminHospitalComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // =====================================================
  // DOCTOR
  // =====================================================
  {
    path: 'doctor',
    component: DoctorLayoutComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['DOCTOR'] },
    children: [
      { path: 'dashboard', component: DashboardDoctorComponent },
      { path: 'pacientes', component: PacientesDoctorComponent },
      { path: 'citas', component: CitasDoctorComponent },
      { path: 'mensajes', component: MensajesDoctorComponent },
      { path: 'historial', component: HistorialDoctorComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // =====================================================
  // PACIENTE
  // =====================================================
  {
    path: 'paciente',
    component: PacienteLayoutComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['PACIENTE'] },
    children: [
      { path: 'dashboard', component: DashboardPacienteComponent },
      { path: 'solicitar-cita', component: SolicitarCitaComponent },
      { path: 'mis-citas', component: MisCitasComponent },
      { path: 'perfil', component: PerfilPacienteComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // =====================================================
  // GESTIÓN DE USUARIOS (SOLO ADMINISTRADORES)
  // =====================================================
  {
    path: 'usuarios',
    component: UsuariosComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN_RED_MEDICA', 'ADMIN_HOSPITAL'] }
  },

  // =====================================================
  // CITAS COMPARTIDAS (SOLO ADMIN Y DOCTOR)
  // =====================================================
  {
    path: 'citas',
    component: CitasComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN_RED_MEDICA', 'ADMIN_HOSPITAL', 'DOCTOR'] }
  },

  // =====================================================
  // REDIRECCIÓN POR DEFECTO
  // =====================================================
  {
    path: 'dashboard',
    redirectTo: '',
    pathMatch: 'full'
  },

  // =====================================================
  // WILDCARD - Redirige a login si la ruta no existe
  // =====================================================
  { path: '**', redirectTo: '/login' }
];
