import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { AppointmentService } from '../../services/appointment.service';
import { Appointment } from '../../interfaces/appointment.interface';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [
    MatFormFieldModule,  // Proporciona el contenedor visual del campo
    MatDatepickerModule, // Permite utilizar el calendario
    MatInputModule,      // Permite integrar input con Angular Material
    FormsModule
  ],
  providers: [
    provideNativeDateAdapter(),
    { provide: MAT_DATE_LOCALE, useValue: 'es-CO' } // Configura la localización para Colombia
  ],
  selector: 'app-appointment',
  styleUrl: './appointment.css',
  templateUrl: './appointment.html',
})
export class AppointmentComponent {
  
  //  GET APPOINTMENT
  citas: Appointment[] = []

  //SELECCIONAR ARCHIVO
  archivoSeleccionado: File | null = null

  //PROCESAR ARCHIVO
  procesandoArchivo = false
  resulado_cargue: any

  //MOSTRA/OCULAR INCONSISTENCIAS
  mostrarInconsistencias  = false

  //FECHA DE ATENCIÓN
  fechaAtencion: Date | null = null

  //FECHA MÍNIMA PERMITIDA
  fechaMinima: Date = new Date()

  constructor( 
    private changeDetectorRef: ChangeDetectorRef,
    private appointmentService: AppointmentService){
      this.listarCitas()
    }

    
    listarCitas(){
      this.appointmentService.getAppointments().subscribe({
        next:(appoitments) =>{
          
          this.citas = appoitments
          this.changeDetectorRef.markForCheck()
        },
        error:(error)=>{
          console.log(error)
        }
      })
    }

    //REFERENCIA PARA LIMPIAR LUEGO EL INPUT
    @ViewChild('archivoInput') archivoInput!: ElementRef


    seleccionarArchivo(event: Event){
      const input = event.target as HTMLInputElement

      if( input.files && input.files.length > 0 ){
        this.archivoSeleccionado = input.files[0]
        console.log(this.archivoSeleccionado)
      }
    }

    procesarArchivo(){
      //console.log("Procesando archivo.....")

      if(this.archivoSeleccionado && this.fechaAtencion){

        this.procesandoArchivo = true

        const formData = new FormData()

        const anio = this.fechaAtencion.getFullYear()
        const mes = String( this.fechaAtencion.getMonth()+1 ).padStart(2,'0')//Se suma 1 por que JS cuenta los meses desde 0
        const dia = String( this.fechaAtencion.getDate()).padStart(2,'0')
        const fechaFormateada = anio +'-'+ mes+ '-'+ dia

        formData.append('file', this.archivoSeleccionado)
        formData.append('fechaAtencion', fechaFormateada)
        //console.log(formData.get('file'))

      this.appointmentService.procesandoArchivo(formData).subscribe({
        next: (cargueCitas) =>{
          console.log('RESPUESTA',cargueCitas)
          this.resulado_cargue = cargueCitas

          this.procesandoArchivo = false  
               
          this.archivoInput.nativeElement.value = ''
          this.archivoSeleccionado = null

          this.listarCitas()

          this.changeDetectorRef.markForCheck()

        },
        error:(error) =>{
          console.log('ERROR', error)

          this.procesandoArchivo = false

          this.archivoInput.nativeElement.value = ''
          this.archivoSeleccionado = null

          this.changeDetectorRef.markForCheck()
        }
      })
      }
    }

    verInconsistencias(){
      this.mostrarInconsistencias = !this.mostrarInconsistencias
    }

}