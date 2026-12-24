
const P = 17;
const A = 2;

const G = { x: 5, y: 1 };

const N = 19;


function mod(a, p) {
    return ((a % p) + p) % p;
}


function inverse(a, p) {

    for (let i = 1; i < p; i++) {

        if (mod(a * i, p) === 1) {
            return i;
        }
    }

}


function pointAdd(P1, P2) {

    if (P1 === null) return P2;
    if (P2 === null) return P1;

    if (
        P1.x === P2.x &&
        mod(P1.y + P2.y, P) === 0
    ) {
        return null;
    }

    let slope;

    if (P1.x === P2.x && P1.y === P2.y) {

        slope = mod(
            (3 * P1.x * P1.x + A) *
            inverse(2 * P1.y, P),
            P
        );

    } else {

        slope = mod(
            (P2.y - P1.y) *
            inverse(P2.x - P1.x, P),
            P
        );
    }

    let x = mod(
        slope * slope - P1.x - P2.x,
        P
    );

    let y = mod(
        slope * (P1.x - x) - P1.y,
        P
    );

    return { x: x, y: y };
}


function pointMultiply(point, k) {

    let result = null;

    while (k > 0) {

        if (k % 2 === 1) {
            result = pointAdd(result, point);
        }

        point = pointAdd(point, point);

        k = Math.floor(k / 2);
    }

    return result;
}



function encryption(message, publicKey, k) {

    let C1 = pointMultiply(G, k);

    let sharedPoint = pointMultiply(publicKey, k);

    let encryptedMessage = [];

    for (let i = 0; i < message.length; i++) {

        let encryptedValue = mod(
            message.charCodeAt(i) + sharedPoint.x,
            P
        );

        encryptedMessage.push(encryptedValue);
    }

    return {
        C1: C1,
        encryptedMessage: encryptedMessage
    };
}



function decryption(encryptedData, privateKey) {

    let sharedPoint = pointMultiply(
        encryptedData.C1,
        privateKey
    );

    let decryptedMessage = "";

    for (let i = 0; i < encryptedData.encryptedMessage.length; i++) {

        let originalValue = mod(
            encryptedData.encryptedMessage[i] -
            sharedPoint.x,
            P
        );

        decryptedMessage += String.fromCharCode(
            originalValue
        );
    }

    return decryptedMessage;
}
