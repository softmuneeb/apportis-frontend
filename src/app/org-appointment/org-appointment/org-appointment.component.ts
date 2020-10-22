import { Component, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { OrgAppointmentService } from "../org-appointment.service";
import { TableDataSource, ValidatorService } from 'angular4-material-table';
import { AppointmentValidatorService } from "../appointment-validator.service";
import { AppointmentSlot } from './AppointmentSlot';
import { AppointmentInfo } from "../appointment.info";
import { NotifierService } from "angular-notifier";
import { UserService } from "src/app/user/user.service";
import { AdminService } from "src/app/user/admin.service";
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { Constants } from "src/app/app.constants";
import { TranslateOrgSpecificPipe } from "src/app/common/pipes/translate-org-specific.pipe";

declare var $: any;

@Component({
    selector: 'app-org-appointment',
    providers: [
        { provide: ValidatorService, useClass: AppointmentValidatorService }
    ],
    templateUrl: './org-appointment.component.html',
    styleUrls: ['./org-appointment.component.scss']
})
export class OrgAppointmentComponent implements OnInit {

    apptTypeName: string;
    isPageLoad: boolean = true;
    apptId: number;
    clinicIds: number[];
    selectedClinicId: number[];
    slotDetails: any = [];
    modelSlotsize: any;
    modelbillingcode: any;
    closeResult = '';
    displayedColumns = ['slotSize', 'billingcode', 'appointmentTypeId'];
    dataSource: TableDataSource<any>;
    appSlotSizes: AppointmentSlot[] = [];
    fee: number = 0;
    isEdit: boolean = false;
    isSelected: boolean = true;
    isCharged: boolean = false;
    is_clinic_admin: boolean = true; //  for view permision of fee row
    is_paid_appoinment: boolean = false;
    heading: string =this.translateOrgSpecific.transform("NewAppointmentType");
    apptInfo = new AppointmentInfo();
    role: string;
    clinicList: any[];
    is_map_with_Appointment: boolean = false;
    constructor(private route: ActivatedRoute
        , private apptService: OrgAppointmentService
        , private router: Router
        , private apptValidator: ValidatorService
        , private notifier: NotifierService
        , private userService: UserService
        , private adminService: AdminService
        , private modalService: NgbModal
        , private translateOrgSpecific: TranslateOrgSpecificPipe) {
    }

    ngOnInit() {
        this.route.params.subscribe(params => {
            if (params['apptId']) {
                this.heading = this.translateOrgSpecific.transform("EditAppointmentType");
            }
        });
        this.userService.getUserInfo().subscribe(
            (info: any) => {
                this.role = info.roles[0];
                if (this.role == "Clinic Admin") {
                    this.getClinicList();
                    this.is_clinic_admin = true
                } else {
                    this.is_clinic_admin = false
                    this.getData();
                }
            }
        );

    }



    getData() {
        this.apptId = 0;
        this.route.params.subscribe(params => {
            if (params['apptId']) {
                this.isEdit = true;
                this.apptId = params['apptId'];

                //commented to disable the validation checking at edit.
                // if (this.role == "Clinic Admin") {
                //     //is check appointmentTypeId is associate with appointment.
                //     this.checkTypeAssociateWithAppointment(this.apptId);
                // }
                // else if (this.role == "System Admin" || this.role == "Organization Admin") {
                //     this.checkTypeAssociateWithOrganizationClinic(this.apptId);
                // }

                this.apptService.getOrgAppointmentDetails(this.apptId).subscribe(
                    (data: any) => {
                        this.apptTypeName = data.appointmentTypeName;
                        this.appSlotSizes = data.slotSizes;
                        this.slotDetails = this.appSlotSizes;
                        this.clinicIds = data.clinicIds;
                        this.dataSource = new TableDataSource<any>(this.appSlotSizes, AppointmentSlot, this.apptValidator);
                        this.dataSource.datasourceSubject.subscribe(appSlotSize => {
                            this.appSlotSizes = appSlotSize;
                        });
                    }
                );
            }
            else {
                this.isEdit = false;
                this.dataSource = new TableDataSource<any>(this.appSlotSizes, AppointmentSlot, this.apptValidator);
                this.dataSource.datasourceSubject.subscribe(appSlotSize => {
                    this.appSlotSizes = appSlotSize;
                });
            }

        })

    }

    saveOrgAppointment() {
        this.apptInfo.AppointmentTypeId = this.apptId;
        this.apptInfo.AppointmentTypeName = this.apptTypeName;
        this.apptInfo.SlotSizes = this.appSlotSizes;
        this.apptInfo.ClinicIds = this.clinicIds;

        if (this.role == "Clinic Admin" && (this.clinicIds == undefined || this.clinicIds.length == 0)) {
            this.notifier.getConfig().behaviour.autoHide = 5000;
            this.notifier.notify('error', this.translateOrgSpecific.transform("YouShouldAssociateAtleastOneClinicMsg"));
        }
        else if (this.appSlotSizes.length == 0) {
            this.notifier.getConfig().behaviour.autoHide = 5000;
            this.notifier.notify('error', this.translateOrgSpecific.transform("YouNeedToHaveMinimumOneAppointmentSlot"));
        }
        else {
            this.isPageLoad = false;
            this.apptService.appoinmentTypeNameIsExist(this.apptInfo).subscribe(
                (data: any) => {
                    if (data.status != '') {
                        if (this.is_clinic_admin) {
                            this.notifier.notify('error', 'Appointment type is already existing for '+ data.status +' clinic(s).Please provide a unique name.');
                            
                        }
                        else {
                            this.notifier.notify('error', this.translateOrgSpecific.transform("AppointmentTypeAlreadyExists"));
                        }
                    }
                    else {
                        this.appoinmentIsExistRelatedToAppoinmentType();
                    }
                });






        }
    }


    appoinmentIsExistRelatedToAppoinmentType() {

        if (this.role == Constants.Cliadmin && this.apptId > 0) {

            this.apptService.existAnyAppoinmentsRelatedtoAppoinmentType(this.apptInfo).subscribe(
                (data: any) => {
                    if (data.status != '') {
                        this.notifier.notify('error', 'You can not edit appointment type, since it is already associated with     ' + data.status + ' existing appointments !');
                    }
                    else {
                        this.saveOrganisationAppoinment();
                    }
                });
        }
        else {

            this.saveOrganisationAppoinment();

        }
    }


    saveOrganisationAppoinment() {


        this.apptService.saveOrgAppointment(this.apptInfo).subscribe(
            (data: HttpResponse<any>) => {
                this.apptService.orgApptLoad = true;
                setTimeout(() => {
                    this.notifier.getConfig().behaviour.autoHide = 5000;
                    this.notifier.notify('success', this.translateOrgSpecific.transform("YourInformationHasBeenSaved"));
                });
                this.router.navigate(['/app/appointmenttype/list']);
            }
        );



    }



    onChange() {
        this.apptTypeName = this.apptTypeName.trim();
    }

    onCancel() {
        this.router.navigate(['/app/appointmenttype/list']);
    }

    getClinicList() {
        this.adminService.getClinicList().subscribe(
            (data: any) => {
                this.clinicList = data;
                //get data
                this.getData();
            }
        )
    }

    // This method associate to Delete Button.
    onDelete(index: number, slot: any) {
        // Delete the corresponding entry from the list.
        if (this.isEdit) {
            if (this.role == "Clinic Admin") {
                //is check appointmentTypeId is associate with appointment.
                this.apptService.getTypeAssociateWithAppointmentslot(slot.appointmentTypeSlotId).subscribe((data: boolean) => {
                    this.is_map_with_Appointment = data;
                    if (this.is_map_with_Appointment == false) {
                        this.slotDetails.splice(index, 1);
                    }
                    if (data) {
                        this.notifier.getConfig().behaviour.autoHide = 7000;
                        this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotDeleteAppointmentSlot"));
                    }
                });

            }
            else if (this.role == "System Admin" || this.role == "Organization Admin") {
                this.apptService.getTypeAssociateWithOrganizationClinic(this.apptId).subscribe((data: boolean) => {
                    this.is_map_with_Appointment = data;
                    if (this.is_map_with_Appointment == false) {
                        this.slotDetails.splice(index, 1);
                    }
                    if (data) {
                        this.notifier.getConfig().behaviour.autoHide = 7000;
                        if (this.role == "System Admin")
                            this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotEditThisAppointmentType"));
                        else
                            this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotEditThisAppointmentTypeSinceAssociatedWithClinics"));
                    }
                });

            }
        }
        else {
            this.slotDetails.splice(index, 1);
        }


    }
    onEdit(content, slot: any, index: number) {

        this.modelSlotsize = slot.slotSize;
        this.modelbillingcode = slot.billingCode;
        this.fee = slot.fee;

        if (this.fee > 0) {
            this.isCharged = true
        }

        if (this.isEdit) {
            if (this.role == "Clinic Admin") {
                //is check appointmentTypeId is associate with appointment.
                this.apptService.getTypeAssociateWithAppointmentslot(slot.appointmentTypeSlotId).subscribe((data: boolean) => {
                    this.is_map_with_Appointment = data;
                    if (this.is_map_with_Appointment == false) {
                        this.modalService.open(content, { centered: true }).result.then((result) => {
                            this.slotDetails[index].slotSize = this.modelSlotsize;
                            this.slotDetails[index].billingCode = this.modelbillingcode;

                            if (this.isCharged) {
                                this.slotDetails[index].fee = this.fee
                            }
                            else {
                                this.slotDetails[index].fee = 0;
                            }

                            this.fee = 0;
                            this.modelSlotsize = null;
                            this.modelbillingcode = "";
                        }
                            , (reason) => {
                                this.modalService.dismissAll();
                            });
                    }
                    if (data) {
                        this.notifier.getConfig().behaviour.autoHide = 7000;
                        this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotEditThisAppointmentSlot"));
                    }
                });

            }
            else if (this.role == "System Admin" || this.role == "Organization Admin") {
                this.apptService.getTypeAssociateWithOrganizationClinic(this.apptId).subscribe((data: boolean) => {
                    this.is_map_with_Appointment = data;
                    if (this.is_map_with_Appointment == false) {
                        this.modalService.open(content, { centered: true }).result.then((result) => {
                            this.slotDetails[index].slotSize = this.modelSlotsize;
                            this.slotDetails[index].billingCode = this.modelbillingcode;

                            if (this.isCharged) {
                                this.slotDetails[index].fee = this.fee
                            }
                            else {
                                this.slotDetails[index].fee = 0;
                            }

                            this.fee = 0;
                            this.modelSlotsize = null;
                            this.modelbillingcode = "";
                        }
                            , (reason) => {
                                this.modalService.dismissAll();
                            });
                    }
                    if (data) {
                        this.notifier.getConfig().behaviour.autoHide = 7000;
                        if (this.role == "System Admin")
                            this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotEditThisAppointmentType"));
                        else
                            this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotEditThisAppointmentTypeSinceAssociatedWithClinics"));
                    }
                });

            }


        }

        else {

            this.modalService.open(content, { centered: true }).result.then((result) => {
                this.slotDetails[index].slotSize = this.modelSlotsize;
                this.slotDetails[index].billingCode = this.modelbillingcode;

                if (this.isCharged) {
                    this.slotDetails[index].fee = this.fee
                }
                else {
                    this.slotDetails[index].fee = "";
                }

                this.fee = 0;
                this.modelSlotsize = null;
                this.modelbillingcode = "";
            }
                , (reason) => {
                    this.modalService.dismissAll();
                });
        }

    }



    open(content) {
        this.modelSlotsize = null;
        this.modelbillingcode = "";

        const modalRef = this.modalService.open(content, { centered: true }).result.then((result) => {
            this.slotDetails.push({ slotSize: this.modelSlotsize, billingCode: this.modelbillingcode, fee: this.fee });
            this.appSlotSizes = this.slotDetails;
            this.modelSlotsize = null;
            this.modelbillingcode = "";
            this.fee = 0;
        }, (reason) => {
            this.modalService.dismissAll();
        });

    }
    checkTypeAssociateWithAppointment(appointmentTypeId) {
        this.apptService.getTypeAssociateWithAppointment(appointmentTypeId).subscribe((data: boolean) => {
            this.is_map_with_Appointment = data;
            if (data) {
                this.notifier.getConfig().behaviour.autoHide = 7000;
                this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotEditThisAppointmentTypeSinceAssociatedWithAppointments"));
            }
        });
    }

    checkTypeAssociateWithOrganizationClinic(appointmentTypeId) {
        this.apptService.getTypeAssociateWithOrganizationClinic(appointmentTypeId).subscribe((data: boolean) => {
            this.is_map_with_Appointment = data;
            if (data) {
                this.notifier.getConfig().behaviour.autoHide = 7000;
                if (this.role == "System Admin")
                    this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotEditThisAppointmentType"));
                else
                    this.notifier.notify('error', this.translateOrgSpecific.transform("YouCannotEditThisAppointmentTypeSinceAssociatedWithClinics"));
            }
        });
    }

    onfreeclick() {
        this.isCharged = false;
        this.is_paid_appoinment = false;
    }
    onchargeclick() {

        this.is_paid_appoinment = true;
        this.fee = null
        this.isCharged = true;
    }
    chargeEntered(fee) {
        if (0 < fee) {
            this.is_paid_appoinment = false;
        }
    }
}
