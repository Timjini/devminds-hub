export interface IContact {
    email: string;
    name: string;
    phone: string;
    subject: string;
    message: string;
}

export interface ContactRequest {
  email: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
}


export interface ContactResponse {
  message: string;
  data: IContact;
}
