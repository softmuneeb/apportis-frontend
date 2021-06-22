export class Alert {
    type: AlertType;
    param?: string;
    message: string;
}

export enum AlertType {
    danger, success
}
