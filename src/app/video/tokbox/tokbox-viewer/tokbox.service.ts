import { Injectable } from '@angular/core';
import * as OT from '@opentok/client';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';
import { environment } from 'src/environments/environment';

@Injectable()
export class TokboxService {
    session: OT.Session;
    token: string;
    API_KEY: string = '46255232';
    SESSION_ID: string = '2_MX40NjI1NTIzMn5-MTU0ODEzOTgyNzczNH5HZ0o2aWI2bk42VzJKTHNmVURoSzdWQWZ-UH4';
    // TOKEN: string = 'T1==cGFydG5lcl9pZD00NjI1NTIzMiZzaWc9ZmU1ZjY3MWQ2NDExMjhjOThiMTZmMzQzNDYxMThkY2FhNjgxMjIyNTpzZXNzaW9uX2lkPTJfTVg0ME5qSTFOVEl6TW41LU1UVTBPREV6T1RneU56Y3pOSDVIWjBvMmFXSTJiazQyVnpKS1RITm1WVVJvU3pkV1FXWi1VSDQmY3JlYXRlX3RpbWU9MTU0ODIyNjY3OSZub25jZT03MTE5MDQmcm9sZT1QVUJMSVNIRVI=';
    private videoApiUrl = environment.apibaseUrl + "/video/";

    constructor(private http: HttpClient) { }

    getOT() {
        return OT;
    }

    public getToken(): Observable<any> {
        return this.http.get(this.videoApiUrl + "Tookboxtoken");
    }


    initSession(token) {
        // if (config.API_KEY && config.TOKEN && config.SESSION_ID) {
        this.session = this.getOT().initSession(this.API_KEY, this.SESSION_ID);
        this.token = token;
        return Promise.resolve(this.session);
        // } 
        // else {
        //     return fetch(config.SAMPLE_SERVER_BASE_URL + '/session')
        //         .then((data) => data.json())
        //         .then((json) => {
        //             this.session = this.getOT().initSession(json.apiKey, json.sessionId);
        //             this.token = json.token;
        //             return this.session;
        //         });
        // }
    }

    connect() {
        return new Promise((resolve, reject) => {
            this.session.connect(this.token, (err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(this.session);
                }
            });
        });
    }
}