import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  AfterViewInit
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  MatPaginator,
  MatPaginatorModule,
  PageEvent
} from '@angular/material/paginator';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [
    CommonModule,
    MatPaginatorModule
  ],
    templateUrl: './paginaiton.component.html',
  styleUrl: './paginaiton.component.css'
})
export class PaginationComponent implements AfterViewInit {

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  @Input()
  length = 0;

  @Input()
  pageIndex = 0;

  @Input()
  pageSize = 10;

  @Input()
  pageSizeOptions = [5, 10, 25, 50, 100];

  @Input()
  showFirstLastButtons = true;

  @Output()
  page = new EventEmitter<PageEvent>();

  ngAfterViewInit(): void {}

  onPage(event: PageEvent) {
    this.page.emit(event);
  }

}