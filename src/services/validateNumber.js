

export function sanitizePhone(value) {
    // Remove qualquer coisa que não seja número
    console.log(value); 
    return value.replace(/\D/g, "").slice(0, 11);
}

// Máscara visual simples e elegante
export function formatPhone(value) {
    const digits = sanitizePhone(value);

    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;

    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

// Validação real, usada no submit
export function isValidPhone(value) {
    const digits = sanitizePhone(value);

    // Exige 11 dígitos (2 DDD + 9 número)
    if (digits.length !== 11) return false;

    // Número brasileiro precisa começar com 9 após o DDD
    if (digits[2] !== "9") return false;

    // DDD não pode ser 00
    if (digits.startsWith("00")) return false;

    return true;
}
