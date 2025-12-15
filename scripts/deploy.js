// deploy.js (VERSIÓN FUNCIONAL Y CORREGIDA PARA DESPLIEGUE)

import hre from "hardhat";
import * as dotenv from 'dotenv';
import { ethers } from "ethers"; // <-- ¡CRÍTICO: Importación de Ethers para Wallet!
dotenv.config();

async function main() {
    const PRIVATE_KEY = process.env.PRIVATE_KEY; 
    
    // 1. Verificación de clave (longitud 66: 0x + 64 chars)
    if (!PRIVATE_KEY || PRIVATE_KEY.length !== 66 || !PRIVATE_KEY.startsWith("0x")) { 
        console.error("ERROR CRÍTICO: La clave privada no tiene el formato 0x + 64 caracteres en el .env.");
        return;
    }

    try {
        // --- 2. OBTENER EL SIGNER FORZADAMENTE ---
        // 2.1. Obtenemos el Provider (conexion a Sepolia)
        const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
        
        // 2.2. Creamos el Wallet (signer) manualmente con la clave del .env
        const deployer = new ethers.Wallet(PRIVATE_KEY, provider); 

        console.log("Desplegando contratos con la cuenta:", await deployer.getAddress());
        
        // 2.3. Leemos el balance para confirmar que hay SepoliaETH
        const balance = await provider.getBalance(await deployer.getAddress());
        console.log("Saldo de la cuenta (ETH):", ethers.formatEther(balance));
        
        // --- 3. DESPLIEGUE DEL CONTRATO ---
        
        // Obtenemos la Factory del Contrato (Usando hre.ethers para la factory)
        // **REEMPLAZA "NombreDeTuContrato"**
        const ContractFactory = await hre.ethers.getContractFactory("contratoandrysrojas", deployer);
        
        // Desplegamos el Contrato (ajusta argumentos si es necesario)
        console.log("Desplegando contratoandrysrojas...");
        const contract = await ContractFactory.deploy();
        
        // Esperamos a que la transacción de despliegue se confirme
        await contract.waitForDeployment();
        
        // Obtener la dirección final del contrato
        const contractAddress = await contract.getAddress();
        
        console.log("¡Contrato contratoandrysrojas desplegado en la dirección:", contractAddress, "!");

    } catch (error) {
        console.error("--- FALLO CRÍTICO EN DESPLIEGUE ---");
        console.error("Asegúrate de tener suficiente SepoliaETH. Detalle:", error);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });