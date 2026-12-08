import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  AfterViewInit,
  OnChanges,
  SimpleChanges,
  TemplateRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  MatTableModule,
  MatTableDataSource
} from '@angular/material/table';

import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule
  ],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements AfterViewInit, OnChanges {

  @Input() columns: TableColumn[] = [];

  @Input() data: any[] = [];

  @Input() actionsTemplateRef: TemplateRef<any> | null = null;

  @Input() cellTemplates: {
    [key: string]: TemplateRef<any>;
  } = {};

  @Output() rowClick = new EventEmitter<any>();

  @Output() sortChange = new EventEmitter<any>();

  @ViewChild(MatSort)
  sort!: MatSort;

  dataSource = new MatTableDataSource<any>();

  displayedColumns: string[] = [];

  ngAfterViewInit(): void {

    this.dataSource.sort = this.sort;

  }

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['data']) {

      this.dataSource.data = this.data;

    }

    if (changes['columns']) {

      this.displayedColumns = this.columns.map(c => c.key);

      if (this.actionsTemplateRef) {

        this.displayedColumns.push('actions');

      }

    }

  }

}