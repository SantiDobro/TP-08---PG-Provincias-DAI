import { Client } from 'pg';
import DBConfig from '../configs/db-config.js'
import LogHelper from '../helpers/log-helper.js'

export default class ProvinceRepository {

    getAllAsync = async () => {
        let returnList = [];
        const client = new Client(DBConfig);
        try {
            await client.connect();
            const sql = `SELECT * FROM provinces ORDER BY display_order ASC, name ASC`;
            const result = await client.query(sql);
            returnList = result.rows;
        } catch (error) {
            LogHelper.logError(error);
            throw error;
        } finally {
            await client.end();
        }
        return returnList;
    }

    getByIdAsync = async (id) => {
        let returnEntity = null;
        const client = new Client(DBConfig);
        try {
            await client.connect();
            const sql = `SELECT * FROM provinces WHERE id=$1`;
            const values = [id];
            const result = await client.query(sql, values);
            if (result.rows.length > 0) {
                returnEntity = result.rows[0];
            }
        } catch (error) {
            LogHelper.logError(error);
            throw error;
        } finally {
            await client.end();
        }
        return returnEntity;
    }

    createAsync = async (province) => {
        let returnEntity = null;
        const client = new Client(DBConfig);
        try {
            await client.connect();
            const sql = `INSERT INTO provinces (name, full_name, latitude, longitude, display_order)
                         VALUES ($1, $2, $3, $4, $5) RETURNING *`;
            const values = [
                province.name,
                province.full_name,
                province.latitude,
                province.longitude,
                province.display_order ?? 0
            ];
            const result = await client.query(sql, values);
            returnEntity = result.rows[0];
        } catch (error) {
            LogHelper.logError(error);
            throw error;
        } finally {
            await client.end();
        }
        return returnEntity;
    }

    updateAsync = async (province) => {
        let returnEntity = null;
        const client = new Client(DBConfig);
        try {
            await client.connect();
            const sql = `UPDATE provinces
                         SET name=$1, full_name=$2, latitude=$3, longitude=$4, display_order=$5
                         WHERE id=$6 RETURNING *`;
            const values = [
                province.name,
                province.full_name,
                province.latitude,
                province.longitude,
                province.display_order ?? 0,
                province.id
            ];
            const result = await client.query(sql, values);
            if (result.rows.length > 0) {
                returnEntity = result.rows[0];
            }
        } catch (error) {
            LogHelper.logError(error);
            throw error;
        } finally {
            await client.end();
        }
        return returnEntity;
    }

    deleteAsync = async (id) => {
        let deletedCount = 0;
        const client = new Client(DBConfig);
        try {
            await client.connect();
            const sql = `DELETE FROM provinces WHERE id=$1`;
            const values = [id];
            const result = await client.query(sql, values);
            deletedCount = result.rowCount;
        } catch (error) {
            LogHelper.logError(error);
            throw error;
        } finally {
            await client.end();
        }
        return deletedCount > 0;
    }
}
