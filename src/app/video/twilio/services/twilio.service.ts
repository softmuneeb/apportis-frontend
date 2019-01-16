import { Injectable, EventEmitter, ElementRef } from '@angular/core';
import { HttpClientModule, HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';
import { Observer } from 'rxjs';
import { connect, createLocalTracks, createLocalVideoTrack } from 'twilio-video';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';
import { environment } from '../../../../environments/environment';


@Injectable()
export class TwilioService {

  remoteVideo: ElementRef;
  localVideo: ElementRef;
  previewing: boolean;
  msgSubject = new BehaviorSubject("");
  participantConnected = new BehaviorSubject(null);
  participantDisconnected = new BehaviorSubject(null);
  localVideoStarted = new BehaviorSubject(null);
  roomObj: any;
  private videoApiUrl = environment.apibaseUrl + "/video/";
  previewTrack: any = null;

  constructor(private http: HttpClient) { }

  getToken(username, roomName): Observable<any> {
    return this.http.get(this.videoApiUrl + "token?user=" + username + "&room=" + roomName);
  }

  connectToRoom(accessToken: string, options): void {
    connect(accessToken, options).then(room => {

      this.roomObj = room;

      if (!this.previewing && options['video']) {
        this.startLocalVideo();
        this.previewing = true;
      }

      room.participants.forEach(participant => {
        this.msgSubject.next("Already in Room: '" + participant.identity + "'");
        // console.log("Already in Room: '" + participant.identity + "'");
        // this.attachParticipantTracks(participant);
      });

      room.on('participantDisconnected', (participant) => {
        // this.msgSubject.next("Participant '" + participant.identity + "' left the room");
        this.participantDisconnected.next(participant);

        this.detachParticipantTracks(participant);
      });

      room.on('participantConnected', (participant) => {
        participant.tracks.forEach(track => {
          this.participantConnected.next(participant);
          let el = track.attach();
          el.setAttribute("style", "width:100%; height:auto");
          this.remoteVideo.nativeElement.appendChild(el);
        });

        // participant.on('trackAdded', track => {
        //   console.log('track added')
        //   this.remoteVideo.nativeElement.appendChild(track.attach());
        //   // document.getElementById('remote-media-div').appendChild(track.attach());
        // });
      });

      // When a Participant adds a Track, attach it to the DOM.
      room.on('trackSubscribed', (track, participant) => {
        console.log(participant.identity + " added track: " + track.kind);
        this.participantConnected.next(participant);
        this.attachTracks([track]);
      });

      // When a Participant removes a Track, detach it from the DOM.
      room.on('trackUnsubscribed', (track, participant) => {
        console.log(participant.identity + " removed track: " + track.kind);
        // if (track.kind == "video")
        this.participantDisconnected.next(participant);
        this.detachTracks([track]);
      });

      room.once('disconnected', room => {
        this.msgSubject.next('You left the Room:' + room.name);
        this.detachTracks([this.previewTrack]);
        this.previewTrack.stop();
        this.previewTrack = null;
        this.previewing = false;

        room.localParticipant.tracks.forEach(track => {
          track.stop();
          var attachedElements = track.detach();
          attachedElements.forEach(element => element.remove());
        });
      });
    });
  }

  attachParticipantTracks(participant): void {
    var tracks = Array.from(participant.tracks.values());
    this.attachTracks([tracks]);
  }

  attachTracks(tracks) {
    tracks.forEach(track => {
      let el = track.attach();
      if (track.kind == "video") {
        el.setAttribute("style", "width:100%; height:auto");
        el.setAttribute('controls', true);
      }
      this.remoteVideo.nativeElement.appendChild(el);
    });
  }

  startLocalVideo(): void {
    var localTracksPromise = createLocalVideoTrack();

    localTracksPromise.then(track => {
      this.localVideoStarted.next(true);
      this.previewTrack = track;
      let el = track.attach();
      el.setAttribute("style", "width:100%; height:auto");
      el.setAttribute('controls', true);
      this.localVideo.nativeElement.appendChild(el);
    });
  }
  /*
    localPreview(): void {
      createLocalVideoTrack().then(track => {
        this.localVideo.nativeElement.appendChild(track.attach());
      });
    }
    */

  detachParticipantTracks(participant) {
    var tracks = Array.from(participant.tracks.values());
    this.detachTracks(tracks);
  }

  detachTracks(tracks): void {
    tracks.forEach(function (track) {
      track.detach().forEach(function (detachedElement) {
        detachedElement.remove();
      });
    });
  }

}
