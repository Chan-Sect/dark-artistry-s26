import {DataHandler, Get} from "./"
import User from "../database/collections/users"
import {RequestHandler} from "express";


const getRange: RequestHandler = (req, res, next) =>
{
    const { from, to } = req.query
    res.locals.query = { ...res.locals.query, from: parseInt(from?.toString() || '0'), to: parseInt(to?.toString() || '0') }
    next()
}

const getSort: RequestHandler = (req, res, next) =>
{
    const { sort } = req.query
    let order = sort?.toString().split('-')[1] || 'asc'
    let by = sort?.toString().split('-')[0] || 'updateTime'
    // if (!sort['time']) sort = { ...sort, time: -1 }

    res.locals.query = { ...res.locals.query, sort: { updateTime: -1, [by]: order === 'asc' ? 1 : 0 } }
    next()

}

const ONE: DataHandler<User>[] = [...Get.Data.byID(User)]
const ALL: DataHandler<User>[] = [getRange, getSort]
const PATCH: DataHandler<User>[] = [...Get.Data.byID(User)]
const DELETE: DataHandler<User>[] = [...Get.Data.byID(User)]

export default { ONE, ALL, PATCH, DELETE }
