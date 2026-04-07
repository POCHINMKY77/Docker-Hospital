import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
    selector: 'app-paciente-layout',
    standalone: true,
    imports: [RouterOutlet, SidebarComponent],
    templateUrl: './paciente-layout.component.html',
    styleUrls: ['./paciente-layout.component.css']
})
export class PacienteLayoutComponent { }
