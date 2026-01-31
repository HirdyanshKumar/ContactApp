import { Router } from "express";
import { Routes } from "../utils/route.Interface";
import ContactController from "../controllers/contact.controller";

class ContactRoutes implements Routes {
    path?: string = "/contact";
    router: Router = Router();
    public contactController = new ContactController();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get(`${this.path}/allContacts`, this.contactController.getContacts);
        this.router.get(`${this.path}/:id`, this.contactController.getContactById);
        this.router.post(`${this.path}/add`, this.contactController.postContact);
        this.router.put(`${this.path}/update/:id`, this.contactController.updateContact);
        this.router.delete(`${this.path}/delete/:id`, this.contactController.deleteContact);
    }
}

export default ContactRoutes;
