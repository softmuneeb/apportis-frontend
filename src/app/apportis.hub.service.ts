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
    private connectLoader = new BehaviorSubject<any>(null);
    public connected = this.connectLoader.asObservable();

    public get connection(): HubConnection {
        return this._connection;
    }

    public iniitializeHub() {
        this._connection = new signalR.HubConnectionBuilder()
            .withUrl(environment.hubUrl + '?token=' + localStorage.getItem('AuthToken'))
            .build();
        this._connection.start().then(() => {
            this.connectLoader.next(null);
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