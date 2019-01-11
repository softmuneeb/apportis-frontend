import { Injectable } from '@angular/core';
import * as signalR from '@aspnet/signalr';
import { environment } from 'src/environments/environment';
import { HubConnection } from '@aspnet/signalr';

@Injectable({
    providedIn: 'root'
})
export class ApportisHubService {

    private _connection: HubConnection;
    public get connection(): HubConnection {
        return this._connection;
    }

    public iniitializeHub() {
        this._connection = new signalR.HubConnectionBuilder()
            .withUrl(environment.hubUrl)
            .build();
        this._connection.start();
    }

    public sendMessage(event, data) {
        if (this._connection) {
            this._connection.invoke(event, data);
        }
    }
}