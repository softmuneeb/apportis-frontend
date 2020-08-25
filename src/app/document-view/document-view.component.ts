import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ResourcesService } from '../resources/resources.service';
import { Constants } from '../app.constants';
import { Console } from 'console';

@Component({
  selector: 'app-document-view',
  templateUrl: './document-view.component.html',
  styleUrls: ['./document-view.component.css']
})
export class DocumentViewComponent implements OnInit {

  constructor(private router: Router, private route: ActivatedRoute, private resourceService: ResourcesService) { }
  Fileurl: string;
  url_available: boolean = false;
  is_image_or_video: boolean = false;
  is_word_doc: boolean = false;
  is_pdf: boolean = false;
  invalid:boolean=false;
  imageTypes: string[] = ['jpg', 'jpeg', 'png'];
  videoTypes: string[] = ['mp4'];
  wordDocTypes: string[] = ['doc', 'docx', 'xlx', 'xlsx', 'ppt', 'pptx'];
  pdfType = Constants.pdfType;
  ngOnInit() {
    var fileName, fileExtension;
    this.route.params.subscribe(param => {
      if (param['fileUrl']) {
        fileName = param['fileUrl'];
        fileExtension = fileName.replace(/^.*\./, '');
        var found = this.imageTypes.find(ele => ele == fileExtension);
        if (this.imageTypes.find(ele => ele == fileExtension)) {
          this.is_pdf = false;
          this.is_word_doc = false;
          this.is_image_or_video = true;
        }
        else if (this.wordDocTypes.find(ele => ele == fileExtension)) {
          this.is_image_or_video = false;
          this.is_pdf = false;
          this.is_word_doc = true;
        }
        else if (this.videoTypes.find(ele => ele == fileExtension)) {
          this.is_pdf = false;
          this.is_word_doc = false;
          this.is_image_or_video = true;
        }
        else if (fileExtension == this.pdfType) {
          this.is_word_doc = false;
          this.is_image_or_video = false;
          this.is_pdf = true;

        }
        else{

this.invalid=true;
        }


        this.resourceService.getUrl(param['fileUrl']).subscribe(data => {
          if (data) {
            var link = data["fileUrl"];
            this.Fileurl = link;
            this.url_available = true;

          }
        });
      }
    });


  }

}
