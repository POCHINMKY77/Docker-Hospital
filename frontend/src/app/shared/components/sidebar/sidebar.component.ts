import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive],
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
    userRole: string = '';
    isCollapsed: boolean = false;
    username: string = '';

    constructor(private authService: AuthService, private router: Router) { }

    ngOnInit(): void {
        const user = this.authService.getUser();
        this.userRole = user?.rol || '';
        this.username = user?.username || '';
    }

    get isAdminRed(): boolean {
        return this.userRole === 'ADMIN_RED_MEDICA';
    }

    get isAdminHospital(): boolean {
        return this.userRole === 'ADMIN_HOSPITAL';
    }

    get isDoctor(): boolean {
        return this.userRole === 'DOCTOR';
    }

    get isPaciente(): boolean {
        return this.userRole === 'PACIENTE';
    }

    get isAdmin(): boolean {
        return this.isAdminRed || this.isAdminHospital;
    }

    toggleSidebar(): void {
        this.isCollapsed = !this.isCollapsed;
    }

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}
