import { Component, Inject, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Angular Material
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

// Shared
import { CardComponent } from '../../../shared/ui/card.component';
import { ServiceDialogComponent } from './service-dialog/service-dialog.component';
import { ServiceService } from '../../../core/services/service.service';
import { SkeletonLoaderComponent } from '../../../shared/skeleton-loader/skeleton-loader.component';

export interface Service {
  _id: string;
  name: string;
  description: string;
  duration: number;
  icon?: string;
  isActive: boolean;
  createdAt: string;
}

@Component({
  selector: 'app-service-management',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDialogModule,
    MatSnackBarModule,
    MatSlideToggleModule,
    CardComponent,
    SkeletonLoaderComponent
  ],
  templateUrl: './service-management.component.html',
  styleUrls: ['./service-management.component.css']
})
export class ServiceManagementComponent implements OnInit {
  displayedColumns: string[] = ['icon', 'name', 'description', 'duration', 'status', 'actions'];
  dataSource = new MatTableDataSource<Service>([]);

  isLoading = true;
  dialogOpen = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private serviceService: ServiceService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.loadServices();
    }
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadServices(): void {
    this.isLoading = true;
    
    this.serviceService.getAllServices().subscribe({
      next: (services: Service[] | any) => {     // ← Fixed here
        this.dataSource.data = services || [];
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error loading services:', err);
        this.snackBar.open('❌ Failed to load services', 'Close', { duration: 4000 });
        this.isLoading = false;
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openAddDialog(): void {
    if (this.dialogOpen) return;
    this.dialogOpen = true;

    const dialogRef = this.dialog.open(ServiceDialogComponent, {
      width: '560px',
      data: { mode: 'add' },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      this.dialogOpen = false;
      if (result) {
        this.loadServices();
        this.snackBar.open('✅ Service added successfully!', 'Close', { duration: 3000 });
      }
    });
  }

  openEditDialog(service: Service): void {
    if (this.dialogOpen) return;
    this.dialogOpen = true;

    const dialogRef = this.dialog.open(ServiceDialogComponent, {
      width: '560px',
      data: { mode: 'edit', service },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      this.dialogOpen = false;
      if (result) {
        this.loadServices();
        this.snackBar.open('✅ Service updated successfully!', 'Close', { duration: 3000 });
      }
    });
  }

  toggleStatus(service: Service): void {
    const newStatus = !service.isActive;
    this.serviceService.updateService(service._id, { ...service, isActive: newStatus }).subscribe({
      next: () => {
        service.isActive = newStatus;
        this.snackBar.open(`✅ Service ${newStatus ? 'activated' : 'deactivated'}`, 'Close', { duration: 2000 });
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('❌ Failed to update status', 'Close', { duration: 3000 });
      }
    });
  }

  deleteService(service: Service): void {
    if (!confirm(`Delete "${service.name}"?`)) return;

    this.serviceService.deleteService(service._id).subscribe({
      next: () => {
        this.loadServices();
        this.snackBar.open('🗑️ Service deleted', 'Close', { duration: 3000 });
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('❌ Failed to delete service', 'Close', { duration: 3000 });
      }
    });
  }
}