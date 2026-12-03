export interface Appointment {
    id: number
    especialidad: string
    especialista: string
    estado: string
    fecha_cita: Date
    codigo_turno: string
    estado_turno: string
    codigo_fact: string
    estado_fact: string
    observacion?: string
    created_at: Date
    updated_at: Date
}