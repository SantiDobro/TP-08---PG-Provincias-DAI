import ProvinceRepository from '../repositories/province-repository.js'
import ValidacionesHelper from '../helpers/validaciones-helper.js'

const repository = new ProvinceRepository();

export default class ProvinceService {

    getAllAsync = async () => {
        return await repository.getAllAsync();
    }

    getByIdAsync = async (id) => {
        return await repository.getByIdAsync(id);
    }

    createAsync = async (province) => {
        const errors = ValidacionesHelper.validateProvince(province);
        if (errors.length > 0) {
            const error = new Error(errors.join(' '));
            error.isValidationError = true;
            throw error;
        }
        return await repository.createAsync(province);
    }

    updateAsync = async (province) => {
        const errors = ValidacionesHelper.validateProvince(province);
        if (errors.length > 0) {
            const error = new Error(errors.join(' '));
            error.isValidationError = true;
            throw error;
        }

        const existing = await repository.getByIdAsync(province.id);
        if (!existing) {
            return null;
        }

        return await repository.updateAsync(province);
    }

    deleteAsync = async (id) => {
        const existing = await repository.getByIdAsync(id);
        if (!existing) {
            return false;
        }
        return await repository.deleteAsync(id);
    }
}
