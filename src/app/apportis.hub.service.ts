import { Injectable } from '@angular/core';
import * as signalR from '@aspnet/signalr';
import { environment } from 'src/environments/environment';
import { HubConnection } from '@aspnet/signalr';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';
import { UserService } from './user/user.service';


@Injectable({
    providedIn: 'root'
})
export class ApportisHubService {

    constructor(private userService: UserService) {

    }

    private _connection: HubConnection;

    private _isConnected: boolean;
    public get isConnected(): boolean {
        return this._isConnected;
    }


    private connectLoader = new BehaviorSubject<any>(false);
    public connected = this.connectLoader.asObservable();

    public get connection(): HubConnection {
        return this._connection;
    }

    public iniitializeHub(reconnectOnError: boolean = true) {
        this._isConnected == false;
        let url = environment.hubUrl;
        if (localStorage.getItem('AuthToken')) {
            url = url + '?token=' + localStorage.getItem('AuthToken');
        }
        this._connection = new signalR.HubConnectionBuilder()
            .withUrl(url)
            .build();
        this._connection.start().then(() => {
            console.log("Connection initilized....");
            this._isConnected = true;
            this._connection.send("start_connection");
            // if (this.userService.isReadyForEmergency) {
            //     this.userService.enableEmergency(true).subscribe();
            // }
            this.connectLoader.next(true);

            this._connection.onclose(error => {
                if (this._isConnected && reconnectOnError) {
                    setTimeout(() => {
                        console.log(error);
                        this.iniitializeHub(reconnectOnError);
                    }, 1000);
                }
            })
        }, (reason) => {
            if (reconnectOnError || this._isConnected == false) {
                console.log(reason);
                setTimeout(() => {
                    this.iniitializeHub(reconnectOnError);
                }, 1000);
            }
        });
    }
    public sendMessage(event: string, data?: any) {
        if (this._connection) {
            if (data)
                this._connection.invoke(event, data);
            else
                this._connection.invoke(event);
        }
    }

    public closeConenction() {
        if (this._isConnected != undefined)
            this._isConnected = false;
        if (this._connection != undefined){
            this._connection.send("close_connection");
            this._connection.stop();
        }
    }


}