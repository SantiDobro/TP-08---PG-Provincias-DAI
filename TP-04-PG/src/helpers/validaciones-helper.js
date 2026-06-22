class ValidacionesHelper {

    validateProvince = (province) => {
        const errors = [];

        if (!province) {
            errors.push('El objeto provincia es requerido.');
            return errors;
        }

        if (!province.name || typeof province.name !== 'string' || province.name.trim().length < 3) {
            errors.push('El campo "name" es requerido y debe tener al menos 3 caracteres.');
        }

        if (!province.full_name || typeof province.full_name !== 'string' || province.full_name.trim().length < 3) {
            errors.push('El campo "full_name" es requerido y debe tener al menos 3 caracteres.');
        }

        if (province.latitude === undefined || province.latitude === null || isNaN(Number(province.latitude))) {
            errors.push('El campo "latitude" es requerido y debe ser numérico.');
        }

        if (province.longitude === undefined || province.longitude === null || isNaN(Number(province.longitude))) {
            errors.push('El campo "longitude" es requerido y debe ser numérico.');
        }

        if (province.display_order !== undefined && province.display_order !== null && isNaN(Number(province.display_order))) {
            errors.push('El campo "display_order" debe ser numérico.');
        }

        return errors;
    }
}

export default new ValidacionesHelper();
