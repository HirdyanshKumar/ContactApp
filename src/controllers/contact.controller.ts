import { Request, Response } from "express";
import ContactModel from "../models/contact.model";

class ContactController {
    public getContacts = async function (req: Request, res: Response) {
        try {
            const contacts = await ContactModel.find();
            return res.status(200).json(contacts);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to fetch contacts" });
        }
    };

    public getContactById = async function (req: Request, res: Response) {
        try {
            const contactId = req.params.id;
            const contact = await ContactModel.findById(contactId);
            if (!contact) {
                return res.status(404).json({ message: "Contact not found" });
            }
            return res.status(200).json(contact);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to fetch contact" });
        }
    };

    public postContact = async function (req: Request, res: Response) {
        try {
            const { name, phoneNumber } = req.body;

            if (!name || typeof name !== "string") {
                return res
                    .status(400)
                    .json({ message: "name is required and must be a string" });
            }

            if (!phoneNumber || typeof phoneNumber !== "string") {
                return res
                    .status(400)
                    .json({ message: "phoneNumber is required and must be a string" });
            }

            const contact = await ContactModel.create({
                name,
                phoneNumber,
            });
            return res.status(201).json(contact);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to create contact" });
        }
    };

    public updateContact = async function (req: Request, res: Response) {
        try {
            const contactId = req.params.id;
            const { name, phoneNumber } = req.body;

            const updatedContact = await ContactModel.findByIdAndUpdate(
                contactId,
                { name, phoneNumber },
                { new: true, runValidators: true }
            );

            if (!updatedContact) {
                return res.status(404).json({ message: "Contact not found" });
            }

            return res.status(200).json(updatedContact);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to update contact" });
        }
    };

    public deleteContact = async function (req: Request, res: Response) {
        try {
            const contactId = req.params.id;
            const deletedContact = await ContactModel.findByIdAndDelete(contactId);

            if (!deletedContact) {
                return res.status(404).json({ message: "Contact not found" });
            }

            return res.status(200).json({ message: "Contact deleted successfully" });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to delete contact" });
        }
    };
}

export default ContactController;
