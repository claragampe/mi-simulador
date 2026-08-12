// Simulador Interactivo: Retiro de Dinero en Cajero Automático
const SALDO_DISPONIBLE = 5000; // Saldo fijo en la cuenta usando 'const'
let continuar = true;          // Variable de control para el bucle 'let'

console.log("🏪 Bienvenido a tu Simulador Bancario");
console.log("💰 Tu saldo disponible actual es de: $" + SALDO_DISPONIBLE);

// 1. ESTRUCTURA DE REPETICIÓN (Bucle while)
while (continuar) {
    
    // Convertimos a número con parseInt
    let montoARetirar = parseInt(prompt("¿Cuánto dinero deseas retirar? (O escribe 0 para salir):"));

    // 2. ESTRUCTURA 
    if (montoARetirar === 0 || isNaN(montoARetirar)) {
        // Si el usuario pone 0 o cancela, el bucle se detiene
        continuar = false;
        console.log("👋 Operación cancelada por el usuario. Gracias por visitarnos.");
    
    } else if (montoARetirar <= 0) {
        // Validar
        console.log("❌ Error: Debes ingresar un monto mayor a $0.");
    
    } else if (montoARetirar <= SALDO_DISPONIBLE) {
        // Operación exitosa
        console.log("✅ Retiro exitoso. Has retirado: $" + montoARetirar);
        console.log("💸 Saldo restante en cuenta: $" + (SALDO_DISPONIBLE - montoARetirar));
        continuar = false; // Detiene el bucle porque ya sacó dinero con éxito
    
    } else {
        // Si pide más dinero del que tiene (montoARetirar > SALDO_DISPONIBLE)
        console.log("❌ Fondos insuficientes. No puedes retirar $" + montoARetirar + " porque tu saldo es de $" + SALDO_DISPONIBLE);
        console.log("🔄 Intenta con un monto menor.");
    }
}

// Mensaje final al terminar todo el flujo
console.log("🔒 Sesión finalizada de forma segura.");
