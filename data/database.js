const Database = require('better-sqlite3');

// Intentamos cargar los inicializadores.
// Si tus archivos tienen otro nombre (ej: initialize-users.js), cámbialo aquí.
const initializeUsuarios = require('./initialize-usuarios'); 
const initializeVideojuegos = require('./initialize-videojuegos');

class DB {
    static instance = null;

    constructor() {
        if (!DB.instance) {
            // Conexión a la base de datos
            this.db = new Database('db.sqlite', { verbose: console.log });
            
            // Inicializar tablas
            // Si te da error aquí, verifica que estos archivos existen en la carpeta data
            try {
                initializeUsuarios(this.db);
                initializeVideojuegos(this.db);
            } catch (e) {
                console.error("Error inicializando tablas:", e.message);
            }
            
            DB.instance = this;
        }
        return DB.instance;
    }

    // Este es el método que tu ruta está buscando
    getConnection() {
        return this.db;
    }
}

// Exportamos la instancia ("new DB()") para que .getConnection() funcione directo
module.exports = new DB();