import express from 'express';
import { StatusCodes } from 'http-status-codes';
import ProvinceService from '../services/province-service.js'
import LogHelper from '../helpers/log-helper.js'

const router = express.Router();
const service = new ProvinceService();

router.get('/', async (req, res) => {
    try {
        const provinces = await service.getAllAsync();
        res.status(StatusCodes.OK).json(provinces);
    } catch (error) {
        LogHelper.logError(error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const province = await service.getByIdAsync(id);
        if (!province) {
            return res.status(StatusCodes.NOT_FOUND).send(`No existe una provincia con id ${id}`);
        }
        res.status(StatusCodes.OK).json(province);
    } catch (error) {
        LogHelper.logError(error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
    }
});

router.post('/', async (req, res) => {
    try {
        const newProvince = await service.createAsync(req.body);
        res.status(StatusCodes.CREATED).json(newProvince);
    } catch (error) {
        if (error.isValidationError) {
            return res.status(StatusCodes.BAD_REQUEST).send(error.message);
        }
        LogHelper.logError(error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
    }
});

router.put('/', async (req, res) => {
    try {
        const updatedProvince = await service.updateAsync(req.body);
        if (!updatedProvince) {
            return res.status(StatusCodes.NOT_FOUND).send(`No existe una provincia con id ${req.body.id}`);
        }
        res.status(StatusCodes.CREATED).json(updatedProvince);
    } catch (error) {
        if (error.isValidationError) {
            return res.status(StatusCodes.BAD_REQUEST).send(error.message);
        }
        LogHelper.logError(error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const wasDeleted = await service.deleteAsync(id);
        if (!wasDeleted) {
            return res.status(StatusCodes.NOT_FOUND).send(`No existe una provincia con id ${id}`);
        }
        res.status(StatusCodes.OK).send(`Provincia con id ${id} eliminada correctamente`);
    } catch (error) {
        LogHelper.logError(error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
    }
});

export default router;
