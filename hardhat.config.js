// hardhat.config.js
require('dotenv').config();
// Requerimos el plugin Ethers, que es esencial
require('@nomiclabs/hardhat-ethers'); 

const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL || "";
const PRIVATE_KEY = process.env.PRIVATE_KEY; 

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
    // Versión de Solidity
    solidity: "0.8.20", 
    
    networks: {
        // Configuración para Sepolia
        sepolia: {
            url: SEPOLIA_RPC_URL,
            // Usar la variable de forma segura
            accounts: PRIVATE_KEY ? [`0x${PRIVATE_KEY}`] : [], 
        },
    },
    paths: {
        sources: "./contracts",
        scripts: "./scripts",
        artifacts: "./artifacts"
    }
};