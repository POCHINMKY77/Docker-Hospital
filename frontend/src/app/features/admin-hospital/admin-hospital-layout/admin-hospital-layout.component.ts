import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
    selector: 'app-admin-hospital-layout',
    standalone: true,
    imports: [RouterOutlet, SidebarComponent],
    templateUrl: './admin-hospital-layout.component.html',
    styleUrls: ['./admin-hospital-layout.component.css']
})
export class AdminHospitalLayoutComponent { }
