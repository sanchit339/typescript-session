"use strict"

import * as Hapi from '@hapi/hapi';
import { APIController } from '../controllers/weather-controller';

export default function(server : Hapi.Server){
    let apiController = new APIController();
    server.route({
        method : 'GET',
        path : '/weather/{city}',
        options : apiController.getWeatherDetails()
    })

    server.route({
        method : 'GET',
        path : '/db/{city}',
        options : apiController.getFromDB()
    })

    server.route({
        method : 'PUT',
        path : '/updateTemp',
        options : apiController.updateCityTemp()
    })

    server.route({
        method : 'DELETE',
        path : '/delcity/{city}',
        options : apiController.deleteCity()
    })

    server.route({
        method : 'GET',
        path : '/createTable',
        options : apiController.createTable()
    })

    server.route({
        method : 'GET',
        path : '/',
        handler : async(req , res) => {
            return res.response("Hii");
        }
    })
}