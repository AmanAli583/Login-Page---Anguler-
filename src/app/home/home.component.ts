// import { ɵnormalizeQueryParams } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
constructor(private route:Router){}
goToProfile(){
  this.route.navigate(['profile'],
    {queryParams:{name: 'Anil Sidhu'}})
}
}
