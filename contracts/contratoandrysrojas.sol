// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title Contratoandrysrojas
 * @dev Contrato para manejar depósitos y retiros de Sepolia (ETH nativo).
 */
contract Contratoandrysrojas {
    
    address payable public owner; 
    mapping(address => uint256) public balances; 

    constructor() {
        owner = payable(msg.sender);
    }

    // Recibe ETH automáticamente sin llamar a una función (e.g., al enviar a la dirección del contrato)
    receive() external payable {
        balances[msg.sender] += msg.value;
    }
    
    // Función de depósito explícito
    function deposit() public payable {
        balances[msg.sender] += msg.value;
    }
    
    // Permite al usuario retirar su saldo
    function withdraw(uint256 _amount) public {
        require(balances[msg.sender] >= _amount, "Saldo insuficiente para el retiro");
        require(_amount > 0, "El monto debe ser mayor a cero");

        // Optimización: Ajuste de saldo antes del envío (Check-Effects-Interaction)
        balances[msg.sender] -= _amount;
        
        // Forma segura de enviar ETH
        (bool success, ) = msg.sender.call{value: _amount}("");
        require(success, "La transferencia de Sepolia fallo");
    }

    // Retiro de fondos del contrato por parte del dueño (emergencia/mantenimiento)
    function emergencyWithdraw(uint256 _amount) public {
        require(msg.sender == owner, "Solo el dueno puede ejecutar el retiro de emergencia");
        require(address(this).balance >= _amount, "Fondos del contrato insuficientes");

        (bool success, ) = owner.call{value: _amount}("");
        require(success, "La transferencia de Sepolia de emergencia fallo");
    }
    
    // Consulta el balance total del contrato
    function getContractBalance() public view returns (uint256) {
        return address(this).balance;
    }
    
    // Consulta el balance depositado por el llamador
    function getMyBalance() public view returns (uint256) {
        return balances[msg.sender];
    }
}