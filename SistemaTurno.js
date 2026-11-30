class paciente{
constructor(nombre, apellido, dni, edad, telefono, sexo){
    this.nombre=nombre;
    this.apellido=apellido;
    this.dni=dni;
    this.edad=edad;
    this.telefono=telefono;
    this.sexo=sexo;
}
    setnombre (nuevoNombre){
        this.nombre=nuevoNombre
    }
    setapellido (nuevoApellido){
        this.apellido=nuevoApellido
    }
    setdni (nuevoDni){
        this.dni=nuevoDni
    }
    setedad (nuevaEdad){
        this.edad=nuevaEdad
    }
    settelefono (nuevoTelefono){
        this.telefono=nuevoTelefono
    }
    setsexo (nuevoSexo){
        this.sexo=nuevoSexo
    }
    getnombre(){
        return this.nombre
    }
    getapellido(){
        return this.apellido
    }
    getdni (){
        return this.dni
    }
    getedad (){
        return this.edad
    }
    gettelefono (){
        return this.telefono
    }
    getsexo (){
        return this.sexo
    }
    toString (){
        return "nombre:" + this.nombre + ", apellido:" + this.apellido + ", dni:" + this.dni + ", edad:" + this.edad + ", telefono:" + this.telefono + ", sexo:" + this.sexo
    }

}


class turno{
    constructor (tipo, fecha, codigo, paciente){ 
        this.tipo=tipo;
        this.fecha=fecha;
        this.codigo=codigo;
        this.paciente=paciente;
}
       settipo(nuevoTipo){
        this.tipo=nuevoTipo
       }
       setfecha (nuevoFecha){
        this.fecha=nuevoFecha
       }
       setcodigo (nuevoCodigo){
        this.codigo=nuevoCodigo
       }
       setpaciente (nuevoPaciente){
        this.paciente=nuevoPaciente
       }
        toString(){
            return "tipo:" + this.tipo + ", fecha:" + this.fecha + ", codigo:" + this.codigo + ", paciente" + this.paciente
         }
    } 


class sistemaTurno{
    constructor(){
        this.pacientes=[]
        this.turnos=[]
        this.cargarDatos=[];

    }
    cargarDatos(){
        let pacientes=localStorage.getItemetItemetItem("pacientes")
        let turnos=localStorage.getItem("turnos")

        if (pacientes != null){
            this.pacientes=JSON.parse(pacientes)
        }
        if (turnos != null){
            this.turnos=JSON.parse(turnos)
        }
    }
    GuardarDatos(){
        localStorage.setItemetItem("pacientes");
        JSON.stringify(this.pacientes);
        localStorage.setItem("turnos");
        JSON.stringify(this.turnos);
        
    }
    buscarPacientes(dni){
        for(let i=0; i<this.pacientes.length;i++){
            if (this.pacientes [i].getdni()==dni)
                return this.pacientes[i]
        }
        return null
    }

    buscarTurno(codigo){
        for(let i=0;i<this.turnos.length;i++){
            if (this.turnos[i].getCodigo()==codigo) {
              return this.turnos[i]  
            }
        }
        return null
    }
    listarTurnosPorDNI(dni){
        let resultado =[]
        for(let i=0;i<this.turnos.length;i++){
            if (this.turnos[i].getpaciente().getdni()==dni) {
              resultado.push(this.turnos[i])
            }
        }
        return resultado
    }



horarioDisponible(tipo,fecha,idExcluir=null){
    for(let i=0;i<this.turnos.length;i++){
        let=Actual=this.turnos[i]
        if(Actual.getCodigo()!=idExcluir&&Actual.getTipo()==tipo&&Actual.getFecha()==fecha){
            return false
        }
    }
    return true;
}
    registrarTurno(turno){
    if(!this.horarioDisponible(turno.getTipo(), turno.getFecha())){
        return false;
    }
    this.turnos.push(turno);
    this.GuardarDatos();
    return true;
    }
}