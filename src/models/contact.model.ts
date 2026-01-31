import { model, Schema } from "mongoose";
import { ContactDocument, ContactModelInterface } from "../utils/contact.interface";

const contactSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
});

const ContactModel = model<ContactDocument, ContactModelInterface>(
    "Contact",
    contactSchema
);

export default ContactModel;
