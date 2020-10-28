import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-empty-clinics-msg-popoup',
  templateUrl: './empty-clinics-msg-popoup.component.html',
  styleUrls: ['./empty-clinics-msg-popoup.component.css']
})
export class EmptyClinicsMsgPopoupComponent implements OnInit {
  @Input() public orgName;
  @Input() public Emptydata: any;
  constructor(private router: Router,
    public activeModal: NgbActiveModal,
    private modalService: NgbModal
  ) { }

  ngOnInit() {
  }
  closeModal() {
    this.activeModal.close();
    this.router.navigate(['/app/dashboard']);

  }

}
