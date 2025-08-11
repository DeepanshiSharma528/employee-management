import { Component } from '@angular/core';
import { EmpService } from '../../services/emp-service';


@Component({
  selector: 'app-add-emp',
  templateUrl: './add-emp.html',
  styleUrls: ['./add-emp.css']
})
export class AddEmpComponent {
  constructor(private empService:EmpService) {}

  addEmp() {
    this.empService.addEmp();
  }
}