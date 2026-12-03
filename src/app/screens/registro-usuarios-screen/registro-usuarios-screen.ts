import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { AuthService } from '../../services/auth-service';
import { AdministradoresService } from '../../services/administradores-service';
import { MaestrosService } from '../../services/maestros-service';
import { AlumnosService } from '../../services/alumnos-service';
import { NotificationService } from '../../services/tools/notification-service';
import { RegistroAdmin } from '../../partials/registro-admin/registro-admin';
import { RegistroAlumnos } from '../../partials/registro-alumnos/registro-alumnos';
import { RegistroMaestros } from '../../partials/registro-maestros/registro-maestros';

@Component({
  selector: 'app-registro-usuarios-screen',
  imports: [
    ...SHARED_IMPORTS,
    RegistroAdmin,
    RegistroAlumnos,
    RegistroMaestros
  ],
  templateUrl: './registro-usuarios-screen.html',
  styleUrl: './registro-usuarios-screen.scss',
})
export class RegistroUsuariosScreen implements OnInit {
  //Realizamos la inyección de dependencias para los servicios que se utilizarán en el componente
  // Inyectamos el servicio de autenticación para manejar la sesión del usuario
  public authService: AuthService = inject(AuthService);
  private location = inject(Location)

  private activatedRoute = inject(ActivatedRoute);
  private administradoresService = inject(AdministradoresService);
  private maestrosService = inject(MaestrosService);
  private alumnosService = inject(AlumnosService);
  private notificationService = inject(NotificationService);

  // Declarar variables globales que se utilizarán en el componente
  public editar: boolean = false;

  public idUser: number = 0;

  // JSON para almacenar los datos del usuario que se está registrando o editando
  public user: any = {};


  //Banderas para el tipo de usuario
  public isAdmin:boolean = false;
  public isAlumno:boolean = false;
  public isMaestro:boolean = false;

  public tipo_user:string = "";
  public tipo:string = "registro-usuarios";
  public rol:string = "";

  constructor() {}

  ngOnInit(): void {

    // Revisar si la URL trae parámetros de edición (registro-usuarios/:rol/:id)
    if (this.activatedRoute.snapshot.params['rol'] !== undefined) {
      this.rol = this.activatedRoute.snapshot.params['rol'];
    }
    if (this.activatedRoute.snapshot.params['id'] !== undefined) {
      this.idUser = Number(this.activatedRoute.snapshot.params['id']);
    }

    if (this.rol !== '' && this.idUser !== 0) {
      this.editar = true;
      this.obtenerUsuarioPorId();
    }
  }

  public obtenerUsuarioPorId(): void {
    if (this.rol === 'administrador') {
      this.administradoresService.obtenerAdminPorId(this.idUser).subscribe({
        next: (response) => {
          this.user = response;
          this.user.first_name = response.user?.first_name || response.first_name;
          this.user.last_name = response.user?.last_name || response.last_name;
          this.user.email = response.user?.email || response.email;
          this.user.tipo_usuario = this.rol;
          this.tipo_user = this.rol;
          this.isAdmin = true;
        },
        error: (error) => {
          console.error('Error al cargar administrador:', error);
          this.notificationService.error('Error al cargar los datos del administrador.');
        },
      });
    } else if (this.rol === 'maestro') {
      this.maestrosService.obtenerMaestroPorId(this.idUser).subscribe({
        next: (response) => {
          this.user = response;
          this.user.first_name = response.user?.first_name || response.first_name;
          this.user.last_name = response.user?.last_name || response.last_name;
          this.user.email = response.user?.email || response.email;
          this.user.tipo_usuario = this.rol;
          this.tipo_user = this.rol;
          this.isMaestro = true;
        },
        error: (error) => {
          console.error('Error al cargar maestro:', error);
          this.notificationService.error('Error al cargar los datos del maestro.');
        },
      });
    } else if (this.rol === 'alumno') {
      this.alumnosService.obtenerAlumnoPorId(this.idUser).subscribe({
        next: (response) => {
          this.user = response;
          this.user.first_name = response.user?.first_name || response.first_name;
          this.user.last_name = response.user?.last_name || response.last_name;
          this.user.email = response.user?.email || response.email;
          this.user.tipo_usuario = this.rol;
          this.tipo_user = this.rol;
          this.isAlumno = true;
        },
        error: (error) => {
          console.error('Error al cargar alumno:', error);
          this.notificationService.error('Error al cargar los datos del alumno.');
        },
      });
    }
  }

  public goBack(){
    this.location.back();
  }

  public radioChange(event: any) {
    if(event.value === "administrador"){
      this.isAdmin = true;
      this.isAlumno = false;
      this.isMaestro = false;
      this.tipo_user = "administrador";
    }else if (event.value === "alumno"){
      this.isAdmin = false;
      this.isAlumno = true;
      this.isMaestro = false;
      this.tipo_user = "alumno";
    }else if (event.value === "maestro"){
      this.isAdmin = false;
      this.isAlumno = false;
      this.isMaestro = true;
      this.tipo_user = "maestro";
    }
  }

}
