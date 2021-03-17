/// <reference types="googlemaps" />
import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { ClinicInfo } from '../ClinicInfo';
import { AdminService } from 'src/app/user/admin.service';
import { AddressInfo } from 'src/app/user/AddressInfo';
import { ActivatedRoute } from '@angular/router';
import { UserInfo } from 'src/app/user/UserInfo';
import { OrgAppointmentService } from 'src/app/org-appointment/org-appointment.service';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { NotifierService } from 'angular-notifier';
import { Title } from '@angular/platform-browser';
import { Constants } from 'src/app/app.constants';


@Component({
  selector: 'app-new-clinic',
  templateUrl: './edit-clinic.component.html',
  styleUrls: ['./edit-clinic.component.css']
})
export class EditClinicComponent implements OnInit {

  clinicInfo: ClinicInfo = new ClinicInfo();
  addressInfo: AddressInfo = new AddressInfo();
  userInfo: UserInfo = new UserInfo();
  name: string;
  address: string;
  heading: string; 
  firstname: string;
  lastname: string;
  role: string;
  email: string;
  initDone: boolean = false;
  isClientAppointmentBook: boolean = false;
  currentAddress: string = '';
  showClientBook: boolean = false;
  roleList: string[] = [];
  isPageLoad: boolean = true;
  timeZoneList: any[] = [];
  clinicAppointmentList: any[];
  newclinicAppointmentList: any[];
  associateAppointmentType: any[];
  appointmentTypesList: number[];
  clinicId: number = 0;
  is_edit: boolean = false;
  @ViewChild("addressEl", {static: true})addressElementRef: ElementRef;

  constructor(private userService: UserService
    , private adminService: AdminService
    , private router: Router
    , private route: ActivatedRoute
    , private apptService: OrgAppointmentService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private notifier: NotifierService
    , private titleService: Title) {

  }

  ngAfterViewInit() {
    this.initializeGooglePlacesAutoComplete();

  }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("Clinics") + " | "+this.translateOrgSpecific.transform("PageTitle"));

    this.heading = this.translateOrgSpecific.transform("NewClinic");
    this.getApplicationRole();
    this.InitializeData();
    this.initDone = true;

  }

  getAppointmentTypeList(clinicId){
    this.apptService.getOrgAppointmentList().subscribe(
      (data: any) => {
        this.clinicAppointmentList = data;
        if (clinicId > 0) {
          this.adminService.getAssosiateAppointmenttypeList(clinicId).subscribe(
            (map: any) => {
              this.associateAppointmentType = map;
              if (this.associateAppointmentType.length > 0) {
                const finalarray = []
                this.clinicAppointmentList.forEach(e1 => {
                  var res = this.associateAppointmentType.find(a => a.appointmentTypeId == e1.appointmentTypeId);
                  if (res == undefined)
                    finalarray.push(e1);
                })
                this.newclinicAppointmentList = finalarray;
              }
              else {
                this.newclinicAppointmentList = this.clinicAppointmentList;
              }
            })
        }
        else {
          this.newclinicAppointmentList = this.clinicAppointmentList;
        }
      })
  }


    InitializeData() {
     this.adminService.getClientAppointmentBook().subscribe(
      (data: any) => {
        var isAppointment=false;
        if (data && data.isClientAppointmentBook == true) {
          isAppointment = true;
          this.showClientBook = true;
        }
        this.route.params.subscribe(param => {
          this.getAppointmentTypeList(param['clinic-id']);
          if (param['clinic-id']) {
            this.clinicId = param['clinic-id'];
            this.userService.getUserTimezone().subscribe(
              (data: any) => {
                this.timeZoneList=data;

                  this.getClinicInfo(param['clinic-id']);
              }
          )
            
            this.heading = this.translateOrgSpecific.transform("EditClinic");
            this.is_edit = true;
          }
          else{
            this.getUserTimezone();
            this.isClientAppointmentBook=isAppointment;
          }
        });
      }
    )
  }

  initializeGooglePlacesAutoComplete() {
    let autocomplete = new google.maps.places.Autocomplete(this.addressElementRef.nativeElement, {
      types: ["geocode"],
      componentRestrictions: {
        country: "us"
      }
    });

    autocomplete.addListener("place_changed", () => {


      let place: google.maps.places.PlaceResult = autocomplete.getPlace();
      // Place object has all the required fields of the address
      // This is how you can retrieve fields from place object (latitude, longitude, streetName, streetNumber, city, state, zip)

      let latitude = place.geometry.location.lat();
      let longitude = place.geometry.location.lng();
      let addressInfo = new AddressInfo();
      for (var i = 0; i < place.address_components.length; i++) {
        for (var j = 0; j < place.address_components[i].types.length; j++) {
          if (place.address_components[i].types[j] == "street_number") {
            let streetNumber = place.address_components[i].long_name;

            addressInfo.address1 = streetNumber + " ";
          }
          if (place.address_components[i].types[j] == "route") {
            let streetName = place.address_components[i].long_name;
            if (addressInfo.address1 != undefined)
              addressInfo.address1 = addressInfo.address1 + streetName;
            else
              addressInfo.address1 = streetName;
          }
          if (place.address_components[i].types[j] == "locality") {
            let city = place.address_components[i].long_name;
            addressInfo.city = city;
          }
          if (place.address_components[i].types[j] == "administrative_area_level_1") {
            let state = place.address_components[i].short_name;
            addressInfo.state = state;
          }
          if (place.address_components[i].types[j] == "postal_code") {
            let zip = place.address_components[i].short_name;
            addressInfo.zip = zip;
          }
        }
      }
      if (addressInfo.city == null || addressInfo.city == undefined) {
        let city = place.address_components[0].long_name;
        addressInfo.city = city;
      }
      addressInfo.latitude = latitude;
      addressInfo.longitude = longitude;
      this.addressInfo = addressInfo;

      // You can look at the place.address_components multi-dimensional array for any other fields
    });
  }

  saveClinic() {
    if(this.clinicInfo.clinicName=="" || this.clinicInfo.clinicName==undefined){
      this.notifier.notify('error', "Please enter the clinic name");
      return;
    }
    if(this.addressInfo ==null || this.addressInfo==undefined || this.addressInfo.city==undefined){
      this.notifier.notify('error', "Please enter the address");
      return;
    }
    if(this.clinicInfo.timeZone=="" || this.clinicInfo.timeZone==undefined){
      this.notifier.notify('error', "Please select a time zone");
      return;
    }
    this.clinicInfo.address = this.addressInfo;
    this.clinicInfo.AppointmentTypes = this.appointmentTypesList;
    this.clinicInfo.isClientAppointmentBook = this.isClientAppointmentBook;
    this.adminService.saveClinic(this.clinicInfo).subscribe(
      (data: any) => {
        this.notifier.notify('success', this.translateOrgSpecific.transform("ClinicsSavedSuccess"));
        this.router.navigate(["/app/clinics"]);
      }
    )
  }

  getApplicationRole() {
    this.adminService.getApplicationRole().subscribe(
      (data: any) => {
        this.roleList = data;
      }
    )
  }

  getClinicInfo(id: number) {

    this.adminService.getClinicInfo(id).subscribe(
      (data: any) => {
        this.clinicInfo.clinicName = data.clinic.clinicName;
        this.clinicInfo.clinicId = data.clinic.clinicId;
        this.clinicInfo.address_id = data.clinic.addressId;
        this.isClientAppointmentBook = data.clinic.isClientAppointmentBook;
        this.clinicInfo.timeZone = data.clinic.timeZone;
        if (data.clinic.address.address1 != "") {
          this.currentAddress = data.clinic.address.address1;
          this.addressInfo.address1 = data.clinic.address.address1;
          this.currentAddress = this.currentAddress + ', ';

        }
        else {
          this.currentAddress = "";
        }

        if (data.clinic.address.address2 != "") {
          this.currentAddress = this.currentAddress + ', ' + data.clinic.address.address2 + ', ';
          this.addressInfo.address2 = data.clinic.address.address2;
        }
        if (data.clinic.address.city != null) {
          this.currentAddress = this.currentAddress + data.clinic.address.city + ', ';
          this.addressInfo.city = data.clinic.address.city;
        }

        if (data.clinic.address.state != null) {
          this.currentAddress = this.currentAddress + data.clinic.address.state + ', ';
          this.addressInfo.state = data.clinic.address.state;
        }

        if (data.clinic.address.zip != null) {
          this.currentAddress = this.currentAddress + data.clinic.address.zip;
          this.addressInfo.zip = data.clinic.address.zip;
        }

        this.currentAddress = this.currentAddress.replace(/,\s*$/, "");
      }
    )
  }

  onChange(param) {

   // appointmentType bind to the  list by edit a new clinic
    if (this.is_edit) { 
      
      // Remove unchecked appointmentType in the list 
      if (param.oldValue != null) {
        this.associateAppointmentType = this.associateAppointmentType.filter((o) => !param.oldValue.includes(+o.appointmentTypeId));
      }

      // Add  appointmentType to the list 
      if ((param.value.length) > 0) {

        for (let i = 0; i < param.value.length; i++) {
          var res = this.clinicAppointmentList.find(e => e.appointmentTypeId == param.value[i])
          this.associateAppointmentType.push(res);
        }
      }
    }

    // appointmentType bind to the  list by creating a new clinic
    else {
      this.associateAppointmentType = this.clinicAppointmentList.filter((o) => param.value.includes(+o.appointmentTypeId));
    }


  }

  getUserTimezone() {
    this.userService.getUserTimezone().subscribe(
        (data: any) => {
          this.timeZoneList=data
            // data = Object.entries(data);
            // for (let timezone of data) {
            //     this.timeZoneList.push({ "fullName": timezone[0], "abbreviation": timezone[1][0] });
            // }
        }
    )
}



}
