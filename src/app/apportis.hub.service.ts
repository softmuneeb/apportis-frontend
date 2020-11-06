import { EventEmitter, Injectable } from '@angular/core';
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
    onMessageReceived= new EventEmitter<any>();  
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
        let protocol = new signalR.JsonHubProtocol();
        this._connection = new signalR.HubConnectionBuilder()
            .withUrl(url)
            .configureLogging(signalR.LogLevel.Information)
            .withHubProtocol(protocol)
            .build();
            this.registerEvents();
        this._connection.start().then(() => {
            console.log("Connection initialized....");
            this.InitilizeConnection("ConnectionStarted")
            this._isConnected = true;
            this.connectLoader.next(true);
         
            
            // this.InitilizeConnection("GetConnectionStarted");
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
    chatMessage(message) {  
        this._connection.invoke('SendMessage', message);  
      }  
    public InitilizeConnection(event: string) {
        if (this._connection) {
                this._connection.invoke(event);
        }
    }
    private registerEvents() {  
        this._connection.on('ConnectionSuccess', (message: any) => {  
          console.log('Succesfully connected the user:' + message);  
        })   

        this._connection.on('receivemessage', (message: any) => {  
            this.onMessageReceived.emit(message);    
          })   
      }  

    public closeConenction() {
        if (this._isConnected != undefined)
            this._isConnected = false;
        if (this._connection != undefined) {
            this._connection.stop();
        }
    }


}