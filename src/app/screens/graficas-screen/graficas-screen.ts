import { Component, inject, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import DatalabelsPlugin from 'chartjs-plugin-datalabels';
import { AdministradoresService } from '../../services/administradores-service';
import { NotificationService } from '../../services/tools/notification-service';

@Component({
  selector: 'app-graficas-screen',
  imports: [
    ...SHARED_IMPORTS
  ],
  templateUrl: './graficas-screen.html',
  styleUrl: './graficas-screen.scss',
})
export class GraficasScreen implements OnInit {
  private notificationService = inject(NotificationService);
  private administradoresService = inject(AdministradoresService);

  public total_user: any = {};

  // Histograma (Líneas)
  lineChartData: any = {
    labels: ['Administradores', 'Maestros', 'Alumnos'],
    datasets: [
      {
        data: [0, 0, 0],
        label: 'Registro de usuarios',
        backgroundColor: '#F88406',
        borderColor: '#F88406',
      }
    ]
  };
  lineChartOption = {
    responsive: false
  };
  lineChartPlugins = [DatalabelsPlugin];

  // Barras (Eventos Académicos)
  barChartData: any = {
    labels: ['Congreso', 'FePro', 'Presentación Doctoral', 'Feria Matemáticas', 'T-System'],
    datasets: [
      {
        data: [34, 43, 54, 28, 74],
        label: 'Eventos Académicos',
        backgroundColor: [
          '#F88406',
          '#FCFF44',
          '#82D3FB',
          '#FB82F5',
          '#2AD84A'
        ]
      }
    ]
  };
  barChartOption = {
    responsive: false
  };
  barChartPlugins = [DatalabelsPlugin];

  // Circular (Pastel)
  pieChartData: any = {
    labels: ['Administradores', 'Maestros', 'Alumnos'],
    datasets: [
      {
        data: [0, 0, 0],
        label: 'Registro de usuarios',
        backgroundColor: [
          '#FCFF44',
          '#F1C8F2',
          '#31E731'
        ]
      }
    ]
  };
  pieChartOption = {
    responsive: false
  };
  pieChartPlugins = [DatalabelsPlugin];

  // Dona
  doughnutChartData: any = {
    labels: ['Administradores', 'Maestros', 'Alumnos'],
    datasets: [
      {
        data: [0, 0, 0],
        label: 'Registro de usuarios',
        backgroundColor: [
          '#F88406',
          '#FCFF44',
          '#31E7E7'
        ]
      }
    ]
  };
  doughnutChartOption = {
    responsive: false
  };
  doughnutChartPlugins = [DatalabelsPlugin];

  constructor() {}

  ngOnInit(): void {
    this.obtenerTotalUsers();
  }

  public obtenerTotalUsers(): void {
    this.administradoresService.getTotalUsuarios().subscribe({
      next: (response) => {
        this.total_user = response;
        const datosUsuarios = [
          response.total_admins || 0,
          response.total_maestros || 0,
          response.total_alumnos || 0,
        ];

        // Reasignar los objetos para que ng2-charts detecte el cambio y redibuje
        this.lineChartData = {
          ...this.lineChartData,
          datasets: [{ ...this.lineChartData.datasets[0], data: datosUsuarios }],
        };
        this.pieChartData = {
          ...this.pieChartData,
          datasets: [{ ...this.pieChartData.datasets[0], data: datosUsuarios }],
        };
        this.doughnutChartData = {
          ...this.doughnutChartData,
          datasets: [{ ...this.doughnutChartData.datasets[0], data: datosUsuarios }],
        };

        this.notificationService.success('Total de usuarios obtenido correctamente');
      },
      error: (error) => {
        console.error('Error al obtener total de usuarios:', error);
        this.notificationService.error('No se pudo obtener el total de usuarios');
      }
    });
  }
}