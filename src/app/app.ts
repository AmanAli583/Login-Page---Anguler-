
import { Component } from '@angular/core';
// import { ProductsService } from './services/products.service';
// import { RouterOutlet } from '@angular/router';
// import { HeaderComponent } from './header/header.component';
import { LoginComponent } from './login/login.component';
// import { LoginComponent } from './login/login.component';
// import { RouterLink, RouterOutlet } from '@angular/router';ngular/core'; 
// import { LoginComponent } from './login/login.component';
// import { ProductsService } from './services/products.service';



@Component({
  selector: 'app-root',
  imports: [LoginComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
