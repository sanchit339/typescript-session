"use strict"

import * as Hapi from '@hapi/hapi';
import { CRUDController } from '../controllers/crud-controller';

export default function(server : Hapi.Server){

    let crudController : CRUDController = new CRUDController;

    server.route({
        method : "GET",
        path : "/createTable",
        options : crudController.createTable()
    })

    server.route({
        method : "GET",
        path:"/users",
        options : crudController.getUsers()
    })

    server.route({
        method : "GET",
        path:"/users/{id}",
        options : crudController.getByUserId()
    })

    server.route({
        method : "POST",
        path:"/createUsers",
        options : crudController.createUser() 
    })

    server.route({
        method : "PUT",
        path:"/updateUser",
        options : crudController.putUser() 
    })

    server.route({
        method : "DELETE",
        path:"/deleteUser/{id}",
        options : crudController.deleteUser()
    })
}