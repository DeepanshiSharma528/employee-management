import { Component } from '@angular/core';
import { EmpService } from '../../services/emp-service';


@Component({
  selector: 'app-delete-emp',
  templateUrl: './delete-emp.html',
  styleUrls: ['./delete-emp.css']
})
export class DeleteEmpComponent {
  constructor(private empService:EmpService) {}

  deleteEmp() {
    this.empService.deleteEmp();
  }
}