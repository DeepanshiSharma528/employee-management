import { Component } from '@angular/core';
import { EmpService } from '../../services/emp-service';


@Component({
  selector: 'app-edit-emp',
  templateUrl: './edit-emp.html',
  styleUrls: ['./edit-emp.css']
})
export class EditEmpComponent {
  constructor(private empService:EmpService) {}

  editEmp() {
    this.empService.editEmp();
  }
}