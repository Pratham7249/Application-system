const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '../applications.json');

const readApplications = async () => {
    try {
        await fs.access(DATA_FILE);
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            // File doesn't exist, create it with empty array
            await fs.writeFile(DATA_FILE, '[]');
            return [];
        }
        throw error;
    }
};

const saveApplication = async (application) => {
    const applications = await readApplications();
    applications.push(application);
    await fs.writeFile(DATA_FILE, JSON.stringify(applications, null, 2));
    return application;
};

module.exports = { readApplications, saveApplication };
