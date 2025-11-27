
const NAME_REGEX = /^[a-zA-ZáàâãäéèêëíìîïóòôõöúùûüçÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇ ]+$/;

export function sanitizeName(value) {
    if(!value) return ""; 
    //deixa apenas letras minúsculas e maiúsculas e espaços 

    //remove espaços duplos 
    //[a-zA-ZáéíóúâêîôûçãõÁÉÍÓÚÂÊÎÔÛÇÃÕ]
    let cleaned = value.replace(/[^a-zA-ZáàâãäéèêëíìîïóòôõöúùûüçÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇ\s]/g, "")
    //limita a 30 caracteres, corta os 30 primeiros. 
    cleaned = cleaned.slice(0, 45);

    return cleaned; 

}


