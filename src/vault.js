const enc = new TextEncoder();
async function derive(pass, salt) {
  const material = await crypto.subtle.importKey(
    "raw",
    enc.encode(pass),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}
export async function seal(config, pass) {
  const salt = crypto.getRandomValues(new Uint8Array(16)),
    iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    await derive(pass, salt),
    enc.encode(JSON.stringify(config)),
  );
  return { salt: [...salt], iv: [...iv], data: [...new Uint8Array(data)] };
}
export async function unlock({ salt, iv, data }, pass) {
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: new Uint8Array(iv) },
    await derive(pass, new Uint8Array(salt)),
    new Uint8Array(data),
  );
  return JSON.parse(new TextDecoder().decode(plain));
}
