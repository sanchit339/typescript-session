"use strict"

import * as Hapi from "@hapi/hapi";
import { createTable } from "../../../model/db/createTable";
import { deleteFormDB, getFromDBService, getWeatherDetails, updateTemp} from "../services/weather-service";
import * as Joi from "joi";
export class APIController{

    constructor (){};

    public createTable(){
        return{
            handler : async(request : Hapi.Request, h : Hapi.ResponseToolkit) => {
                try {
                    const result = await createTable();
                    return h.response(result);
                } catch (error) {
                    console.log(`Error : ${error}`);
                    throw error;    
                }
            },
            description : 'Create Table',
            notes : 'This API Creates the Table "report" or Return Table is Present is table was previously created.',
            tags : ['api'] 
        }
    }

    public getWeatherDetails(){
        return{
            handler : async(request : Hapi.Request, h : Hapi.ResponseToolkit) => {
                const { city } = request.params;
                console.log(city);
                
                try {
                    const result = await getWeatherDetails(city);
                    console.log(result);
                    
                    return h.response(result);
                } catch (error) {
                    console.log(`Error : ${error}`);
                    throw error;    
                }
            },
            
            description : 'Call API and Save to reocrd to DB',
            notes : 'The API returns Data of 7 days of which recent day data is taken and saved into the DB',
            tags : ['api'],
            validate: {
                params: Joi.object({
                    city: Joi.string().max(50).required(), 
                }),
            },
            
        }
    }

    public getFromDB(){
        return{
            handler : async(request : Hapi.Request, h : Hapi.ResponseToolkit) => {
                const { city } = request.params;
                try {
                    const result = await getFromDBService(city);
                    return h.response(result);
                } catch (error) {
                    console.log(`Error : ${error}`);
                    throw error;    
                }
            },
            description : 'Get Records from the DB',
            notes : 'Return data if present in the DB',
            tags : ['api'],
            validate: {
                params: Joi.object({
                    city: Joi.string().max(50).required(), 
                }),
            },
        }
    }
    public deleteCity(){
        return{
            handler : async(request : Hapi.Request, h : Hapi.ResponseToolkit) => {
                const { city } = request.params;
                try {
                    const result = await deleteFormDB(city);
                    return h.response(result);
                } catch (error) {
                    console.log(`Error : ${error}`);
                    throw error;    
                }
            },
            description : 'Delete City',
            notes : 'Delete the complete record',
            tags : ['api'],
            validate: {
                params: Joi.object({
                    city: Joi.string().max(50).required(), 
                }),
            },
        }
    }

    public updateCityTemp(){
        return{
            handler : async(request : Hapi.Request, h : Hapi.ResponseToolkit) => {
                const { city , temp } = request.query;
                try {
                    const result = await updateTemp(city , temp);
                    return h.response(result);
                } catch (error) {
                    console.log(`Error : ${error}`);
                    throw error;    
                }
            },
            description : 'Update the Temp of the city provided',
            notes : 'Updates the temp of the city provided',
            tags : ['api'],
        }
    }
}

