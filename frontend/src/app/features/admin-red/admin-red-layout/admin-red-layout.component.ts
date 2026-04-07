import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
    selector: 'app-admin-red-layout',
    standalone: true,
    imports: [RouterOutlet, SidebarComponent],
    templateUrl: './admin-red-layout.component.html',
    styleUrls: ['./admin-red-layout.component.css']
})
export class AdminRedLayoutComponent { }
