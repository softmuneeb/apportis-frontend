import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-waiting',
    templateUrl: './waiting.component.html',
    styleUrls: ['./waiting.component.css']
})
export class WaitingComponent implements OnInit {

    displayedColumns: string[] = ['name', 'apptTime', 'timeIn', 'appointmentId'];
    public appointments: any[] = [
        { name: 'John Doe', apptTime: '10:30 AM', timeIn: '10:20 AM', appointmentId: 1 },
        { name: 'Sarah woods', apptTime: '11:00 AM', timeIn: '10:40 AM', appointmentId: 2 },
        { name: 'James Andrews', apptTime: '12:00 PM', timeIn: '11:50 AM', appointmentId: 3 },
        { name: 'Louis Philippe', apptTime: '12:30 PM', timeIn: '12:20 PM', appointmentId: 4 }
    ];;

    constructor() { }

    ngOnInit(): void {


    }

    public connect(element: any) {
        alert(element.appointmentId)
    }
}
