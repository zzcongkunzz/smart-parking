import {AES, enc} from "crypto-js";

const secretKey = 'e18b7234c7a56e23d8f4c728c0b9a8b8c1d5e4a9d3f6b1c0e2a7b9c5f0d8a4e2';
const isEncryptAndDecrypt = true;

export function EncryptStore(data) {
    if(isEncryptAndDecrypt) {
        //Sử dụng mã hóa
        localStorage.setItem("store", AES.encrypt(JSON.stringify(data), secretKey).toString());
    }
    else{
        //Không mã hóa
        localStorage.setItem("store", JSON.stringify(data));
    }

}

export function DecryptStore() {
    const itm = localStorage.getItem("store");
    let store;
    if (!!itm) {
        if(isEncryptAndDecrypt) {
            //Sử dụng mã hóa
            const bytes = AES.decrypt(itm, secretKey);
            const decrypted = bytes.toString(enc.Utf8);
            store = JSON.parse(decrypted);
        }
        else {
            // Không dùng mã hóa
            store = JSON.parse(itm);
        }

        //console.log(store);
    }
    return store;
}