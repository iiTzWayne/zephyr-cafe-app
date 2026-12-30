import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular'; // Stop the Infinate Page Openning Loop Only AbleTo Navigate the Pages

@Component({
  selector: 'app-page2',
  templateUrl: './page2.page.html',
  styleUrls: ['./page2.page.scss'],
  standalone:false
})
export class Page2Page implements OnInit {

  constructor(private route: Router, private navctrl: NavController) { }

  Backtopage(){
    this.navctrl.back();
    // this.route.navigate(['/page1']);
  }

  ngOnInit() {
  }

}
