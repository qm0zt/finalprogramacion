class Paciente {
    constructor(dni, nombre, apellido, telefono, correo) {
        this.dni = dni;
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
    }

    toString() {
        return this.nombre + " " + this.apellido;
    }
}

class Turno {
    constructor(id, dniPaciente, tipoAtencion, especialidad, fecha, hora) {
        this.id = id;
        this.dniPaciente = dniPaciente;
        this.tipoAtencion = tipoAtencion;
        this.especialidad = especialidad;
        this.fecha = fecha;
        this.hora = hora;
        this.estado = "Pendiente";
    }
}

class SistemaTurnos {
    constructor() {
        this.pacientes = [];
        this.turnos = [];
        this.cargarDatos();
    }

    cargarDatos() {
        let pacientesGuardados = localStorage.getItem("pacientes");
        let turnosGuardados = localStorage.getItem("turnos");

        if (pacientesGuardados != null) {
            this.pacientes = JSON.parse(pacientesGuardados);
        }
        if (turnosGuardados != null) {
            this.turnos = JSON.parse(turnosGuardados);
        }
    }

    guardarDatos() {
        localStorage.setItem("pacientes", JSON.stringify(this.pacientes));
        localStorage.setItem("turnos", JSON.stringify(this.turnos));
    }

    buscarPaciente(dni) {
        for (let i = 0; i < this.pacientes.length; i++) {
            if (String(this.pacientes[i].dni) === String(dni)) {
                return this.pacientes[i];
            }
        }
        return null;
    }

    registrarPaciente(paciente) {
        if (this.buscarPaciente(paciente.dni) != null) {
            return false;
        }
        this.pacientes.push(paciente);
        this.guardarDatos();
        return true;
    }

    buscarTurno(id) {
        for (let i = 0; i < this.turnos.length; i++) {
            if (Number(this.turnos[i].id) === Number(id)) {
                return this.turnos[i];
            }
        }
        return null;
    }

    listarTurnos() {
        return this.turnos;
    }

    listarTurnosPorDNI(dni) {
        let resultado = [];
        for (let i = 0; i < this.turnos.length; i++) {
            if (String(this.turnos[i].dniPaciente) === String(dni)) {
                resultado.push(this.turnos[i]);
            }
        }
        return resultado;
    }

    horarioDisponible(especialidad, fecha, hora, idExcluir = null) {
        for (let i = 0; i < this.turnos.length; i++) {
            let turnoActual = this.turnos[i];
            if (
                Number(turnoActual.id) !== Number(idExcluir) &&
                turnoActual.especialidad === especialidad &&
                turnoActual.fecha === fecha &&
                turnoActual.hora === hora &&
                turnoActual.estado !== "Cancelado"
            ) {
                return false;
            }
        }
        return true;
    }

    registrarTurno(turno) {
        if (!this.horarioDisponible(turno.especialidad, turno.fecha, turno.hora)) {
            return false;
        }
        this.turnos.push(turno);
        this.guardarDatos();
        return true;
    }

    cancelarTurno(id) {
        let turno = this.buscarTurno(id);
        if (turno == null || turno.estado === "Cancelado") {
            return false;
        }
        turno.estado = "Cancelado";
        this.guardarDatos();
        return true;
    }

    modificarTurno(id, nuevosDatos) {
        let turno = this.buscarTurno(id);
        if (turno == null) {
            return false;
        }
        if (!this.horarioDisponible(nuevosDatos.especialidad, nuevosDatos.fecha, nuevosDatos.hora, id)) {
            return false;
        }
        turno.tipoAtencion = nuevosDatos.tipoAtencion;
        turno.especialidad = nuevosDatos.especialidad;
        turno.fecha = nuevosDatos.fecha;
        turno.hora = nuevosDatos.hora;

        this.guardarDatos();
        return true;
    }

    eliminarTurno(id) {
        for (let i = 0; i < this.turnos.length; i++) {
            if (Number(this.turnos[i].id) === Number(id)) {
                this.turnos.splice(i, 1);
                this.guardarDatos();
                return true;
            }
        }
        return false;
    }

    generarID() {
        let mayorID = 0;
        for (let i = 0; i < this.turnos.length; i++) {
            if (Number(this.turnos[i].id) > mayorID) {
                mayorID = Number(this.turnos[i].id);
            }
        }
        return mayorID + 1;
    }
}

const sistema = new SistemaTurnos();