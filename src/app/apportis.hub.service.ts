import { Injectable } from '@angular/core';
import * as signalR from '@aspnet/signalr';
import { environment } from 'src/environments/environment';
import { HubConnection } from '@aspnet/signalr';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';

@Injectable({
    providedIn: 'root'
})
export class ApportisHubService {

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

    public iniitializeHub() {
        let url = environment.hubUrl;
        if (localStorage.getItem('AuthToken')) {
            url = url + '?token=' + localStorage.getItem('AuthToken');
        }
        this._connection = new signalR.HubConnectionBuilder()
            .withUrl(url)
            .build();
        this._connection.start().then(() => {
            this._isConnected = true;
            this.connectLoader.next(true);

            this._connection.onclose(error => {
                if (this._isConnected) {
                    setTimeout(() => {
                        this._isConnected = false;
                        console.log(error);
                        this.iniitializeHub();
                    }, 1000);
                }
            })
        }, (reason) => {
            this._isConnected = false;
            console.log(reason);
            setTimeout(() => {
                this.iniitializeHub();
            }, 1000);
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
}