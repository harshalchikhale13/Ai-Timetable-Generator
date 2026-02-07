const fs = require('fs-extra');
const path = require('path');

const STORAGE_DIR = path.join(__dirname, '../../storage');

/**
 * JSON Store - Handles all JSON file operations
 * Provides CRUD operations for JSON-based storage
 */
class JsonStore {
    constructor(filename) {
        this.filepath = path.join(STORAGE_DIR, filename);
    }

    /**
     * Read all data from JSON file
     */
    async readAll() {
        try {
            await fs.ensureFile(this.filepath);
            const data = await fs.readJson(this.filepath, { throws: false });
            return data || [];
        } catch (error) {
            console.error(`Error reading ${this.filepath}:`, error);
            return [];
        }
    }

    /**
     * Write all data to JSON file
     */
    async writeAll(data) {
        try {
            await fs.ensureFile(this.filepath);
            await fs.writeJson(this.filepath, data, { spaces: 2 });
            return true;
        } catch (error) {
            console.error(`Error writing ${this.filepath}:`, error);
            return false;
        }
    }

    /**
     * Find item by ID
     */
    async findById(id) {
        const data = await this.readAll();
        return data.find(item => item.id === id);
    }

    /**
     * Find items by criteria
     */
    async findBy(criteria) {
        const data = await this.readAll();
        return data.filter(item => {
            return Object.keys(criteria).every(key => item[key] === criteria[key]);
        });
    }

    /**
     * Create new item
     */
    async create(item) {
        const data = await this.readAll();

        // Generate ID if not provided
        if (!item.id) {
            item.id = this.generateId(data);
        }

        // Check for duplicate ID
        if (data.find(i => i.id === item.id)) {
            throw new Error(`Item with ID ${item.id} already exists`);
        }

        data.push(item);
        await this.writeAll(data);
        return item;
    }

    /**
     * Update item by ID
     */
    async update(id, updates) {
        const data = await this.readAll();
        const index = data.findIndex(item => item.id === id);

        if (index === -1) {
            throw new Error(`Item with ID ${id} not found`);
        }

        data[index] = { ...data[index], ...updates, id }; // Preserve ID
        await this.writeAll(data);
        return data[index];
    }

    /**
     * Delete item by ID
     */
    async delete(id) {
        const data = await this.readAll();
        const filteredData = data.filter(item => item.id !== id);

        if (data.length === filteredData.length) {
            throw new Error(`Item with ID ${id} not found`);
        }

        await this.writeAll(filteredData);
        return true;
    }

    /**
     * Generate unique ID
     */
    generateId(existingData) {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        let id = `${timestamp}${random}`;

        // Ensure uniqueness
        while (existingData.find(item => item.id === id)) {
            id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
        }

        return id;
    }

    /**
     * Clear all data (for testing)
     */
    async clear() {
        await this.writeAll([]);
        return true;
    }

    /**
     * Count items
     */
    async count() {
        const data = await this.readAll();
        return data.length;
    }
}

module.exports = JsonStore;
