import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-turn_display',
  styleUrl: './turn_display.css',
  templateUrl: './turn_display.html',
})
export class Turn_displayComponent {
  // =====================================
  // FECHA Y HORA
  // =====================================

  fechaHora = 'Jueves, 03 de Diciembre de 2026 | 10:24 AM';


  // =====================================
  // TURNO ACTUALMENTE LLAMADO
  // =====================================

  turnoActual = {
    mensaje: '¡Ahora te llamamos!',
    codigo: 'MG1',
    paciente: 'Jorge Ramírez Castro',
    consultorio: 'Consultorio 3'
  };


  // =====================================
  // PACIENTES PENDIENTES DE FACTURACIÓN
  // =====================================

  pacientesFacturacion = [

    {
      codigo: 'F-PED1',
      paciente: 'María López García',
      especialidad: 'Pediatría'
    },

    {
      codigo: 'F-MG1',
      paciente: 'Carlos Pérez Ruiz',
      especialidad: 'Medicina General'
    },

    {
      codigo: 'F-TR1',
      paciente: 'Ana Torres Silva',
      especialidad: 'Traumatología'
    },

    {
      codigo: 'F-PED2',
      paciente: 'Luis Rodríguez Méndez',
      especialidad: 'Pediatría'
    },

    {
      codigo: 'F-UR1',
      paciente: 'Sofía Herrera Díaz',
      especialidad: 'Urología'
    }

  ];


  // =====================================
  // PACIENTES PENDIENTES DE CONSULTORIO
  // =====================================

  pacientesConsultorio = [

    {
      codigo: 'MG1',
      paciente: 'Jorge Ramírez Castro',
      especialidad: 'Medicina General'
    },

    {
      codigo: 'MG2',
      paciente: 'Diana Vargas Romero',
      especialidad: 'Medicina General'
    },

    {
      codigo: 'PED1',
      paciente: 'Andrés Sánchez Molina',
      especialidad: 'Pediatría'
    },

    {
      codigo: 'TR1',
      paciente: 'Valentina Gómez Torres',
      especialidad: 'Traumatología'
    },

    {
      codigo: 'UR1',
      paciente: 'Fernando Díaz Morales',
      especialidad: 'Urología'
    }

  ];


  // =====================================
  // IDENTIFICAR PACIENTE RESALTADO
  // =====================================

  codigoFactLlamado = 'F-PED1';

  codigoTurnoLlamado = 'MG1';
}
