"use strict";

import * as Hapi from "@hapi/hapi";
import {
  deleteUserById,
  getAllUsers,
  getByUserId,
  insertUser,
  updateUser,
} from "../services/crud-services";
import { createTable } from "../../../model/db/createTable";
import * as Joi from "joi";

export class CRUDController {
  constructor() {}

  public createTable() {
    return {
      handler: async (request: Hapi.Request, h: Hapi.ResponseToolkit) => {
        try {
          const result = await createTable();
          return result;
        } catch (error) {
          // console.log(`Error : ${error}`);
          throw error;
        }
      },
    };
  }

  public getUsers() {
    return {
      handler: async (request: Hapi.Request, h: Hapi.ResponseToolkit) => {
        try {
          const results = await getAllUsers();
          const ans = results.rows;
          return h.response(ans);
        } catch (error) {
          // console.log(`Error : ${error}`);
          throw error;
        }
      },
    };
  }

  public getByUserId() {
    return {
      handler: async (request: Hapi.Request, h: Hapi.ResponseToolkit) => {
        const id = request.params.id;
        try {
          const result = await getByUserId(id);
          return h.response(result.rows);
        } catch (error) {
          // console.log(`Error : ${error}`);
          throw error;
        }
      },
      validate: {
        params: Joi.object({
          id: Joi.number(),
        }),
      },
    };
  }

  public createUser() {
    return {
      handler: async (request: Hapi.Request, h: Hapi.ResponseToolkit) => {
        const name = request.query.name;
        const email = request.query.email;
        try {
          const result = await insertUser(name, email);
          return h.response(result);
        } catch (error) {
          // console.log(`Error : ${error}`);
          throw error;
        }
      },
      validate: {
        query: Joi.object({
          name: Joi.string().min(5).max(10).required(),
          email: Joi.string().email().required(),
        }),
      },
    };
  }

  public putUser() {
    return {
      handler: async (request: Hapi.Request, h: Hapi.ResponseToolkit) => {
        const id: number = request.query.id;
        const email: string = request.query.email;
        try {
          const result = await updateUser(id, email);
          return h.response(result);
        } catch (error) {
          // console.log(`Error : ${error}`);
          throw error;
        }
      },
      validate: {
        query: Joi.object({
          id: Joi.number().required(),
          email: Joi.string().email().required(),
        }),
      },
    };
  }

  public deleteUser() {
    return {
      handler: async (request: Hapi.Request, h: Hapi.ResponseToolkit) => {
        const id: number = request.params.id;
        try {
          const result = await deleteUserById(id);
          return h.response(result);
        } catch (error) {
          // console.log(`Error : ${error}`);
          throw error;
        }
      },
      validate: {
        params: Joi.object({
          id: Joi.number().required(),
        }),
      },
    };
  }
}
