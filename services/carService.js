const cars = require('../helpers/mockData');

class CarService {
    async getAll(make) {
        if (make) {
            return cars.filter(c => c.make.toLowerCase() === make.toLowerCase());
        }
        return cars;
    }

    async getById(id) {
        return cars.find(c => c.id === id);
    }

    async create(data) {
        const newCar = {
            id: cars.length > 0 ? cars[cars.length - 1].id + 1 : 1,
            ...data
        };
        cars.push(newCar);
        return newCar;
    }

    async update(id, data) {
        const index = cars.findIndex(c => c.id === id);
        if (index === -1) return null;
        cars[index] = { id, ...data };
        return cars[index];
    }

    async delete(id) {
        const index = cars.findIndex(c => c.id === id);
        if (index === -1) return null;
        return cars.splice(index, 1)[0];
    }
}

module.exports = new CarService();