import { ChangeDetectorRef, Component, Inject, OnDestroy, OnInit, PLATFORM_ID, TemplateRef, ViewChild} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TableComponent, TableColumn } from '../../../shared/ui/table/table.component';
import { CardComponent } from '../../../shared/ui/card.component';
import { DataGridToolbarComponent } from '../../../shared/ui/data-grid-toolbar/data-grid-toolbar.component';
import { PaginationComponent } from '../../../shared/ui/paginaiton/paginaiton.component';
import { BookingService } from '../../../core/services/booking.service';
import { SkeletonLoaderComponent } from '../../../shared/skeleton-loader/skeleton-loader.component';
import { AddBookingDialogComponent } from '../../../shared/ui/add-booking-dialog/add-booking-dialog.component';

// ---------- Interfaces ----------
interface Booking {
  _id: string;
  patient: { name: string; phone: string; email: string };
  service: { name: string };
  date: string;
  status: string;
}

interface BookingTableRow {
  id: string;
  bookingId: string;
  patientName: string;
  phone: string;
  email: string;
  serviceName: string;
  date: string;
  status: string;
}

@Component({
  selector: 'app-bookings-list',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    TableComponent,
    DataGridToolbarComponent,
    PaginationComponent,
    SkeletonLoaderComponent,
  ],
  templateUrl: './bookings-list.component.html',
  styleUrls: ['./bookings-list.component.css'],
})
export class BookingsListComponent implements OnInit, OnDestroy {
  @ViewChild('statusTemplate', { static: true })
  statusTemplate!: TemplateRef<any>;

  // ---------- State ----------
  isLoading = false;
  hasError = false;
  errorMessage = '';
  searchTerm = '';

  private allBookings: BookingTableRow[] = [];
  filteredBookings: BookingTableRow[] = [];
  pagedBookings: BookingTableRow[] = [];

  selectedStatus = 'All';

  // ---------- Pagination ----------
  totalItems = 0;
  pageIndex = 0;
  pageSize = 10;
  pageSizeOptions = [5, 10, 25, 50, 100];
  showFirstLastButtons = true;

  // ---------- Table ----------
  columns: TableColumn[] = [
    { key: 'bookingId', label: 'Booking ID', sortable: true },
    { key: 'patientName', label: 'Patient', sortable: true },
    { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email' },
    { key: 'serviceName', label: 'Service', sortable: true },
    { key: 'date', label: 'Date', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
  ];
  cellTemplates: { [key: string]: TemplateRef<any> } = {};

  // ---------- Cleanup ----------
  private destroy$ = new Subject<void>();

  constructor(
    private bookingService: BookingService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.cellTemplates = { status: this.statusTemplate };
    if (isPlatformBrowser(this.platformId)) {
      this.loadBookings();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ---------- Data Fetching ----------
  loadBookings(): void {
    this.isLoading = true;
    this.hasError = false;
    this.errorMessage = '';

    this.bookingService
      .getBookings()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Booking[]) => {
          this.isLoading = false;
          this.allBookings = this.mapToTableRows(data);
          this.applyFilterAndResetPage();
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.isLoading = false;
          this.hasError = true;
          this.errorMessage = err?.error?.message || 'Failed to load bookings. Please try again.';
          this.cdr.markForCheck();
        },
      });
  }

  // ---------- Mapping ----------
  private mapToTableRows(bookings: Booking[]): BookingTableRow[] {
    return bookings.map((b) => ({
      id: b._id,
      bookingId: b._id ? b._id.slice(-8) : 'N/A',
      patientName: b.patient?.name || 'N/A',
      phone: b.patient?.phone || 'N/A',
      email: b.patient?.email || 'N/A',
      serviceName: b.service?.name || 'N/A',
      date: new Date(b.date).toLocaleDateString('en-IN'),
      status: b.status || 'pending',
    }));
  }

  // ---------- Filtering ----------
  onFilter(status: string): void {
    this.selectedStatus = status;
    this.pageIndex = 0;
    this.applyFilterAndResetPage();
  }

  private applyFilterAndResetPage(): void {
    let result = [...this.allBookings];

    // Filter by status
    if (this.selectedStatus !== 'All') {
      result = result.filter(
        (row) => row.status.toLowerCase() === this.selectedStatus.toLowerCase()
      );
    }

    // Filter by search term
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.trim().toLowerCase();
      result = result.filter(
        (row) =>
          row.patientName.toLowerCase().includes(term) ||
          row.bookingId.toLowerCase().includes(term) ||
          row.serviceName.toLowerCase().includes(term) ||
          row.phone.includes(term) ||
          row.email.toLowerCase().includes(term)
      );
    }

    this.filteredBookings = result;
    this.totalItems = this.filteredBookings.length;
    this.updatePagedData();
    this.cdr.markForCheck();
  }

  // ---------- Pagination ----------
  onPageEvent(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updatePagedData();
    this.cdr.markForCheck();
  }

  private updatePagedData(): void {
    const start = this.pageIndex * this.pageSize;
    const end = start + this.pageSize;
    this.pagedBookings = this.filteredBookings.slice(start, end);
  }

  // ---------- User Interactions ----------
  onRowClick(row: BookingTableRow): void {
    if (row.id) this.router.navigate(['/admin/bookings', row.id]);
  }

  onSearch(value: string): void {
    this.searchTerm = value;
    this.pageIndex = 0;
    this.applyFilterAndResetPage();
  }

  addBooking(): void {
    const dialogRef = this.dialog.open(AddBookingDialogComponent, {
      width: '600px',
      maxWidth: '95vw',
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.loadBookings();
      }
    });
  }

  exportBookings(): void {
    // Implement export logic
  }
}