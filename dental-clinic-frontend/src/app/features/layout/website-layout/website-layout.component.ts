import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Header } from '../../../shared/header/header';
import { Footer } from '../../footer/footer';


@Component({
  selector: 'app-website-layout',
  standalone: true,
  imports: [RouterModule,Header,Footer],
  templateUrl: './website-layout.component.html',
  styleUrl: './website-layout.component.css'
})
export class WebsiteLayoutComponent {

}
