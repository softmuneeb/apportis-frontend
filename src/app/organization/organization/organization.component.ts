import { Component, OnInit } from "@angular/core";
import { OrgService } from "../org.service";
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { NotifierService } from "angular-notifier";
import { OrgAppointmentService } from "src/app/org-appointment/org-appointment.service";
import { UserService } from "../../user/user.service";
import { ThemeInfo } from "../themeinfo";
import { ThemeService } from "src/app/theme/theme.service";
import { Constants } from "src/app/app.constants";
import { TranslateOrgSpecificPipe } from "src/app/common/pipes/translate-org-specific.pipe";
import { Title } from "@angular/platform-browser";

@Component({
    selector: 'app-organization',
    templateUrl: './organization.component.html',
    styleUrls: ['./organization.component.scss']
})
export class OrganizationComponent implements OnInit {

    //user role variable - use for checking if user is System Admin or not
    role: string;

    clinicOrgName: string;
    isPageLoad: boolean = true;
    orgId: number;
    organizationTypeId: number;
    waitingRoomlevelId: number;
    orgAppointmentList: any[] = [];
    showAppointmentTypes: boolean = false;
    showDetails: boolean = false;
    appointmentTypesList: number[] = [];
    themeList: ThemeInfo[] = [];
    themId: number;

    selectedFile: File = null;
    selectedSponsorFile: File = null;
    imageUrl: string = "assets/logo.png";
    imageSponsorUrl: string = "assets/logo.png";
    isImageSet: boolean = false;
    isSponsorImageSet: boolean = false;
    public _profileImageUrl: string;
    public _sponsorImageUrl: string;
    organisationTypeList: any = [];
    waitingRoomleveltype: any = [];
    critical_hospital_id: number;
    hospital_orgtype_id: number;

    university_id: number;
    school_id: number;
    isClientAppointmentBook: boolean = true;
    appLogoheight: any;
    appLogowidth: any;
    loginLogoHeight: any;
    loginLogoWidth: any;
    applogoHeightError: boolean = false;
    appLogoWidthError: boolean = false;
    loginLogoHeightError: boolean = false;
    loginLogoWidthError: boolean = false;
    university: string = Constants.University;
    school: string = Constants.School;
    orgType: string = null;
    sponsorLogoList: any[] = [];
    // removedSponsorList: any[] =[];
    removedSponsorIdList: any[] = [];
    websiteUrl: string = null;
    isEnableSponsor: boolean = false;
    isEnableDonation: boolean = false;
    paymentUrl: string;
    isAllowMultipleLocation: boolean = false;
    isEnableClientMap: boolean = true;
    isAllowMultipleClinician: boolean = false;
    isuniversitySchool: boolean = false;
    numberOfClinicians: string = Constants.All;
    numberOfSocialWorkers: string = Constants.All;
    numberOfLocation: string = Constants.Multiple;

    get profileImageUrl(): any {
        return this._profileImageUrl;
    }
    set profileImageUrl(user: any) {
        this._profileImageUrl = user;
        this.isImageSet = true;
    }

    get sponsorImageUrl(): any {
        return this._sponsorImageUrl;
    }
    set sponsorImageUrl(user: any) {
        this._sponsorImageUrl = user;
        this.isSponsorImageSet = true;
    }

    imageClicked() {
        var elem = document.getElementById('profileFile');
        if (elem && document.createEvent) {
            var evt = document.createEvent("MouseEvents");
            evt.initEvent("click", true, false);
            elem.dispatchEvent(evt);
        }
    }


    sponsorImageClicked() {
        var elem = document.getElementById('sponsorFile');
        if (elem && document.createEvent) {
            var evt = document.createEvent("MouseEvents");
            evt.initEvent("click", true, false);
            elem.dispatchEvent(evt);
        }
    }

    fileChanged(files, e) {
        var _the = this;
        var mimeType = files[0].type;
        if (mimeType.match(/image\/*/) == null) {
            this.notifier.notify('error', this.translateOrgSpecific.transform("UploadedFileShouldBeImage"));
        }
        else {
            if (files && files[0]) {
                //2MB checking
                if (files[0].size < 2097152) {
                    var reader = new FileReader();
                    reader.onload = function (e: any) {
                        _the.isImageSet = true;
                        _the.imageUrl = e.target.result;
                    }

                    reader.readAsDataURL(files[0]);
                    this.selectedFile = files[0];
                    this.isImageSet = true;
                    reader.onload = (_event) => {
                        this.profileImageUrl = reader.result;
                    }

                }
                else {
                    console.log("Image size error");
                    this.notifier.notify('error', this.translateOrgSpecific.transform("FailedToUploadImage"));

                }
            }
        }
    }


    sponsorfileChanged(files, e) {
        var _the = this;
        var mimeType = files[0].type;
        if (mimeType.match(/image\/*/) == null) {
            this.notifier.notify('error', this.translateOrgSpecific.transform("UploadedFileShouldBeImage"));
        }
        else {
            if (files && files[0]) {
                //2MB checking
                if (files[0].size < 2097152) {
                    var reader = new FileReader();
                    reader.onload = function (e: any) {
                        _the.isSponsorImageSet = true;
                        _the.imageSponsorUrl = e.target.result;
                    }

                    reader.readAsDataURL(files[0]);
                    this.selectedSponsorFile = files[0];
                    this.isSponsorImageSet = true;
                    reader.onload = (_event) => {
                        this.sponsorImageUrl = reader.result;
                    }

                }
                else {
                    console.log("Image size error");
                    this.notifier.notify('error', this.translateOrgSpecific.transform("FailedToUploadImage"));

                }
            }
        }
    }


    constructor(private route: ActivatedRoute
        , private orgService: OrgService
        , private router: Router
        , private notifier: NotifierService
        , private apptService: OrgAppointmentService
        , private userService: UserService
        , private themService: ThemeService
        , private translateOrgSpecific: TranslateOrgSpecificPipe
        , private titleService: Title) {
    }

    ngOnInit() {
        this.numberOfSocialWorkers = Constants.All;
        //set title
        this.titleService.setTitle(this.translateOrgSpecific.transform("Organizations") + " | "+this.translateOrgSpecific.transform("PageTitle"));

        if (this.themService.currentTheme.value != null && this.themService.currentTheme.value != "")
            this.themService.setActiveThem(this.themService.currentTheme.value);
        this.getAllThemes();
        this.apptService.getOrgAppointmentList().subscribe(
            (data: any) => {
                this.orgAppointmentList = data;
            }
        )

        this.userService.getUserInfo().subscribe(
            (data: any) => {
                this.role = data.roles[0];
                this.getOrganizationType();
            }
        )
        // this.getOrganizationType();
        // this.getWaitingRoomLevelType();

    }

    getDetails() {

        this.route.params.subscribe(param => {

            if (param["org-id"] != null || this.role == "Organization Admin") {

                this.orgService.getOrganizationDetails(param["org-id"]).subscribe(
                    (data: any) => {
                        if (data) {
                            this.orgId = data.clinicalOrgId;
                            this.showAppointmentTypes = false;
                            this.clinicOrgName = data.clinicalOrgName;
                            this.waitingRoomlevelId = data.waitingRoomlevelId;
                            this.organizationTypeId = data.organizationTypeId;
                            if (this.organizationTypeId == this.school_id || this.organizationTypeId == this.university_id) {
                                this.isuniversitySchool = true;
                            }
                            this.isClientAppointmentBook = data.isClientAppointmentBook;
                            this.isAllowMultipleLocation = data.isAllowMultipleLocation;
                            if(this.isAllowMultipleLocation){
                                this.numberOfLocation=Constants.Multiple
                            }
                            else{
                                this.numberOfLocation=Constants.One;
                            }
                            this.isEnableClientMap = !data.isEnableClientMap;
                            this.isAllowMultipleClinician = data.isAllowMultipleClinician;
                            if (data.numberOfSocialWorkers != undefined && data.numberOfSocialWorkers != '') {
                                this.numberOfSocialWorkers = data.numberOfSocialWorkers;
                            }
                            else {
                                this.numberOfSocialWorkers = Constants.All
                            }
                            this.showDetails = true;
                            this.appLogoheight = data.appLogoHeight;
                            this.appLogowidth = data.appLogoWidth;
                            this.loginLogoHeight = data.loginLogoHeight;
                            this.loginLogoWidth = data.loginLogoWidth;
                            this.orgType = data.organizationType;
                            this.isEnableSponsor = data.isEnableSponsor;
                            this.isEnableDonation = data.isEnableDonation;
                            this.paymentUrl = data.paymentUrl;
                            if (this.isEnableClientMap) {
                                this.numberOfClinicians = Constants.All
                            }
                            else {
                                if (this.isAllowMultipleClinician)
                                    this.numberOfClinicians = Constants.Multiple;
                                else
                                    this.numberOfClinicians = Constants.One;
                            }
                        }

                        if (data.themeId == null) {
                            if (this.themeList.length > 0) {
                                this.themId = this.themeList[0].id;
                                var theme = this.themeList.filter(
                                    t => t.id === this.themId)[0].name;
                                this.themService.setActiveThem(theme);
                            }
                        }
                        else {
                            this.themId = data.themeId;
                            var theme = this.themeList.filter(
                                t => t.id === this.themId)[0].name;

                            if (this.role == "System Admin")
                                this.themService.setActiveThem(Constants.Default);
                            else
                                this.themService.setActiveThem(theme);
                        }

                        if (data["orgLogoUrl"] != "")
                            this.profileImageUrl = data["orgLogoUrl"];
                        this.themService.orgLogoImageUrl.next(this.profileImageUrl);
                        if (data.clinicalOrgSponsorLogoList && data.clinicalOrgSponsorLogoList.length > 0) {
                            this.sponsorLogoList = data.clinicalOrgSponsorLogoList;

                        }

                    }
                );
            }
            else if (param["org-id"] == null) {
                this.orgService.getCurrentOrganizationDetails().subscribe(
                    (data: any) => {
                        this.orgId = data.clinicalOrgId;
                        this.showAppointmentTypes = true;
                        this.clinicOrgName = data.clinicalOrgName;
                        this.showDetails = true;
                        this.waitingRoomlevelId = data.waitingRoomlevelId;
                        this.organizationTypeId = data.organizationTypeId;
                        if (this.organizationTypeId == this.school_id || this.organizationTypeId == this.university_id) {
                            this.isuniversitySchool = true;
                        }
                        this.isClientAppointmentBook = data.isClientAppointmentBook;
                        this.isEnableClientMap = !data.isEnableClientMap;
                        this.isAllowMultipleClinician = data.isAllowMultipleClinician;
                        this.isAllowMultipleLocation = data.isAllowMultipleLocation;
                        if(this.isAllowMultipleLocation){
                            this.numberOfLocation=Constants.Multiple
                        }
                        else{
                            this.numberOfLocation=Constants.One;
                        }
                        this.appLogoheight = data.appLogoHeight;
                        this.appLogowidth = data.appLogoWidth;
                        this.loginLogoHeight = data.loginLogoHeight;
                        this.loginLogoWidth = data.loginLogoWidth;
                        this.orgType = data.organizationType;
                        this.isEnableSponsor = data.isEnableSponsor;
                        if (this.isEnableClientMap) {
                            this.numberOfClinicians = Constants.All
                        }
                        else {
                            if (this.isAllowMultipleClinician)
                                this.numberOfClinicians = Constants.Multiple;
                            else
                                this.numberOfClinicians = Constants.One;
                        }

                        if (data.numberOfSocialWorkers != undefined && data.numberOfSocialWorkers != '') {
                            this.numberOfSocialWorkers = data.numberOfSocialWorkers;
                        }
                        else {
                            this.numberOfSocialWorkers = Constants.All
                        }
                    }
                )
            }


        });
    }
    onChange() {
        this.clinicOrgName = this.clinicOrgName.trim();
    }
    onpaymenturlChange() {
        this.paymentUrl = this.paymentUrl.trim();
    }
    onchangeLevel() {
        if (this.waitingRoomlevelId != undefined && this.numberOfClinicians != Constants.All && (this.organizationTypeId == this.hospital_orgtype_id)) {
            const filterdata = this.waitingRoomleveltype.filter(obj => (obj.codeId == this.waitingRoomlevelId));
            if (filterdata[0].value == Constants.ClinicWaitingRoomLevel) {
                this.isEnableClientMap = true;
                this.numberOfClinicians = Constants.All
                this.notifier.notify("warning", this.translateOrgSpecific.transform("InvalidConfiguration"));
            }
        }
    }
    checkboxChange() {
        if (this.numberOfClinicians != Constants.All) {
            if (this.critical_hospital_id != this.organizationTypeId) {
                if (this.waitingRoomlevelId != undefined && this.organizationTypeId == this.hospital_orgtype_id) {
                    var filterdata = this.waitingRoomleveltype.filter(obj => (obj.codeId == this.waitingRoomlevelId));
                    if (filterdata[0].value == Constants.ClinicWaitingRoomLevel) {
                        filterdata = this.waitingRoomleveltype.filter(obj => (obj.value == Constants.ClinicianWaitingRoomLevel))
                        this.waitingRoomlevelId = filterdata[0].codeId;
                        this.notifier.notify("warning", this.translateOrgSpecific.transform("InvalidConfiguration"));
                    }
                }
            }
        }
    }
    onOrgSave() {

        this.isPageLoad = false;
        if (this.clinicOrgName) {
            if (this.numberOfClinicians == Constants.All)
                this.isEnableClientMap = true;
            else {
                this.isEnableClientMap = false;

                if (this.numberOfClinicians == Constants.Multiple)
                    this.isAllowMultipleClinician = true;
                else
                    this.isAllowMultipleClinician = false;
            }

                if(!this.isuniversitySchool){
                    this.numberOfSocialWorkers=undefined;
                }

                if( this.numberOfLocation ==Constants.One){
                    this.isAllowMultipleLocation=false;
                }
                else{
                    this.isAllowMultipleLocation=true;
                }


            this.orgService.saveOrganization(this.clinicOrgName, this.orgId, this.selectedFile,
                this.appointmentTypesList, this.themId.toString(), this.organizationTypeId,
                this.waitingRoomlevelId, this.isClientAppointmentBook, !this.isEnableClientMap,
                this.appLogoheight, this.appLogowidth, this.loginLogoHeight,
                this.loginLogoWidth, this.isEnableSponsor, this.sponsorLogoList,
                this.removedSponsorIdList, this.isEnableDonation, this.paymentUrl, this.isAllowMultipleClinician, this.isAllowMultipleLocation, this.numberOfSocialWorkers).subscribe((data: HttpResponse<any>) => {
                    this.orgService.orgListLoad = true;
                    //only navigate to organization list if user role is System admin.
                    //Otherwise, stay in the current routes
                    if (this.role == 'System Admin') {
                        this.router.navigate(['/app/organization/list']);
                    } else {
                        this.notifier.getConfig().behaviour.autoHide = 5000;
                        this.notifier.notify('success', this.translateOrgSpecific.transform("YourInformationHasBeenSaved"));
                        //set theme
                        var theme = this.themeList.filter(
                            t => t.id === this.themId)[0].name;
                        this.getDetails();
                        location.reload();
                    }
                    // location.reload();

                },
                    ((err: HttpErrorResponse) => {

                    })
                )
        }
    }

    onCancel() {
        this.router.navigate(['/app/organization/list']);
    }

    getAllThemes() {
        this.orgService.getThemes().subscribe(
            (data: any) => {
                this.themeList = data;
                if (this.themeList.length > 0) {
                    var defaultTheme = this.themeList.filter(x => x.name == Constants.Default)
                    this.themId = defaultTheme[0].id;
                }
            }
        )
    }
    showRoleSelect() {

    }
    getOrganizationType() {
        this.orgService.getOrganizationType().subscribe((list: any) => {
            this.organisationTypeList = list;

            const filterdata = this.organisationTypeList.filter(obj => (obj.value == Constants.Opi_org));
            this.critical_hospital_id = filterdata[0].codeId;

            const filter = this.organisationTypeList.filter(obj => (obj.value == Constants.University));
            this.university_id = filter[0].codeId;

            const details = this.organisationTypeList.filter(obj => (obj.value == Constants.School));
            this.school_id = details[0].codeId;

            const filterhospitalorgdata = this.organisationTypeList.filter(obj => (obj.value == Constants.Hospital_org));
            this.hospital_orgtype_id = filterhospitalorgdata[0].codeId;



            this.getWaitingRoomLevelType();
        });
    }
    getWaitingRoomLevelType() {
        this.orgService.getWaitingRoomLevelType().subscribe((list: any) => {
            list.forEach(element => {
                element.value = this.translateOrgSpecific.transform(element.value)
            });

            this.waitingRoomleveltype = list;
            this.waitingRoomleveltype.sort((a, b) => a.value.localeCompare(b.value));


            this.getDetails();
        });
    }


    onChangeDimension() {
        if (this.appLogoheight && this.appLogoheight > 50) {
            this.applogoHeightError = true;
        }
        else {
            this.applogoHeightError = false;
        }
        if (this.appLogowidth && this.appLogowidth > 130) {
            this.appLogoWidthError = true
        }
        else {
            this.appLogoWidthError = false;
        }
        if (this.loginLogoHeight && this.loginLogoHeight > 300) {
            this.loginLogoHeightError = true;
        }
        else {
            this.loginLogoHeightError = false;
        }
        if (this.loginLogoWidth && this.loginLogoWidth > 300) {
            this.loginLogoWidthError = true
        }
        else {
            this.loginLogoWidthError = false;
        }
    }


    addSponsorDetails() {
        let data = { sponsorLogoUrl: this.sponsorImageUrl, websiteUrl: this.websiteUrl, sponsorLogoImage: this.selectedSponsorFile };
        this.sponsorLogoList.push({ sponsorLogoUrl: this.sponsorImageUrl, websiteUrl: this.websiteUrl, sponsorLogoImage: this.selectedSponsorFile });

        this.sponsorImageUrl = null;
        this.websiteUrl = null;
        this.isSponsorImageSet = false;
    }

    removeSponsorData(index, data) {
        if (data.sponsorId) {
            this.removedSponsorIdList.push(data.sponsorId);
        }
        this.sponsorLogoList.splice(index, 1);
    }

    orgTypeChange(event) {
        if (this.university_id == event || this.school_id == event) {
            this.isuniversitySchool = true;
        }
        else {
            this.isuniversitySchool = false;
        }
    }

}