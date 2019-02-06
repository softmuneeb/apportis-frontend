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
            this.connectLoader.next(true);
        }, (reason) => {
            alert(reason)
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