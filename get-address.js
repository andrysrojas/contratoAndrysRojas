// get-address.js (CÓDIGO DE RECUPERACIÓN DE WALLET)

import hre from "hardhat"; 
import * as dotenv from 'dotenv';
import { ethers } from "ethers"; // <-- ¡CAMBIO CRÍTICO AQUÍ!
dotenv.config();

async function main() {
    
    const PRIVATE_KEY = process.env.PRIVATE_KEY; 
    const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL;

    // Verificación de clave (longitud 66: 0x + 64 chars)
    if (!PRIVATE_KEY || PRIVATE_KEY.length !== 66 || !PRIVATE_KEY.startsWith("0x")) { 
        console.error("ERROR CRÍTICO: El formato de PRIVATE_KEY es incorrecto en el .env.");
        console.error("Debe tener 66 caracteres (incluyendo el 0x) en el archivo .env.");
        return;
    }

    try {
        // 1. Hardhat aún gestiona el entorno, pero creamos el provider y la wallet con la importación directa de 'ethers'.
        // Usamos JsonRpcProvider, que es común en ambas versiones (o al menos un alias).
        const provider = new ethers.JsonRpcProvider(SEPOLIA_RPC_URL); 
        
        // 2. Creamos el objeto Wallet (signer) directamente
        const wallet = new ethers.Wallet(PRIVATE_KEY, provider); 
        
        // 3. Verificamos la conexión
        console.log("-> DIRECCIÓN PÚBLICA (ÉXITO):", await wallet.getAddress());
        console.log("-> ¡Conexión con Sepolia establecida!");
        
    } catch (error) {
        console.error("--- FALLO AL INICIALIZAR LA WALLET ---");
        console.error("La clave es incorrecta O la URL RPC es inválida O el conflicto de versiones es profundo.");
        console.error("Detalle del Error:", error.message);
        throw error;
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });