import { Document, Model } from "mongoose";

export interface ContactInterface {
    name: string;
    phoneNumber: string;
}

export interface ContactDocument extends Document, ContactInterface { }

export type ContactModelInterface = Model<ContactDocument>;
