// Simulador Interactivo: Retiro de Dinero en Cajero Automático
const SALDO_DISPONIBLE = 5000; // Saldo fijo en la cuenta usando 'const'
let continuar = true;          // Variable de control para el bucle 'let'


// FUNCIÓN PARA MOSTRAR RESULTADOS
// Recibe un mensaje como parámetro y lo muestra
// tanto en la consola como en un alert.
const mostrarResultado = (mensaje) => {
    console.log(mensaje);
    alert(mensaje);
};


// FUNCIÓN PARA CALCULAR EL SALDO RESTANTE
// Recibe el saldo y el monto a retirar como parámetros.
// Utilizamos return para devolver el resultado.
function calcularSaldo(saldo, monto) {
    return saldo - monto;
}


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

        // NUEVO: llamada a la función
        mostrarResultado("👋 Operación cancelada por el usuario. Gracias por visitarnos.");
    
    
    } else if (montoARetirar <= 0) {
        
        // Validar
        mostrarResultado("❌ Error: Debes ingresar un monto mayor a $0.");
    
    
    } else if (montoARetirar <= SALDO_DISPONIBLE) {
        
        // Operación exitosa

        // Llamamos a la función para calcular
        // el saldo que queda después del retiro.
        let saldoRestante = calcularSaldo(
            SALDO_DISPONIBLE,
            montoARetirar
        );

        // Usamos la función para mostrar el resultado
        mostrarResultado(
            "✅ Retiro exitoso. Has retirado: $" + montoARetirar +
            "\n💸 Saldo restante en cuenta: $" + saldoRestante
        );

        continuar = false; // Detiene el bucle porque ya sacó dinero con éxito
    
    } else {
        
        // Si pide más dinero del que tiene
        // (montoARetirar > saldo_disponible)

        mostrarResultado(
            "❌ Fondos insuficientes. No puedes retirar $" + montoARetirar + " porque tu saldo es de $" + SALDO_DISPONIBLE +
            "\n🔄 Intenta con un monto menor."
        );
    }
}


// Mensaje final al terminar todo el flujo
console.log("🔒 Sesión finalizada de forma segura.");