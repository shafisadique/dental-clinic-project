import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-grid-toolbar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './data-grid-toolbar.component.html',
  styleUrls: ['./data-grid-toolbar.component.css']
})
export class DataGridToolbarComponent {

  // ===========================
  // HEADER
  // ===========================

  @Input() title: string = '';

  @Input() subtitle: string = '';

  // ===========================
  // SEARCH
  // ===========================

  @Input() searchText: string = '';

  @Input() searchPlaceholder: string = 'Search...';

  // ===========================
  // BUTTONS
  // ===========================

  @Input() showAddButton: boolean = true;

  @Input() addButtonText: string = 'Add New';

  @Input() showExportButton: boolean = false;

  // ===========================
  // FILTER
  // ===========================

  @Input() filters: string[] = [];

  @Input() selectedFilter: string = '';

  // ===========================
  // EVENTS
  // ===========================

  @Output() search = new EventEmitter<string>();

  @Output() filterChange = new EventEmitter<string>();

  @Output() add = new EventEmitter<void>();

  @Output() export = new EventEmitter<void>();

  // ===========================
  // METHODS
  // ===========================

  onSearch(value: string): void {
    this.search.emit(value);
  }

  onFilter(value: string): void {
    this.filterChange.emit(value);
  }

  addClicked(): void {
    this.add.emit();
  }

  exportClicked(): void {
    this.export.emit();
  }

}