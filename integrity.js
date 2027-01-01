// Import map berisi hash SRI modul CrootJS yang dipakai script.js (termasuk storage.js yang
// diimpor api.js): browser menolak modul yang isinya berubah di balik URL yang sama.
// Skrip klasik yang dimuat paling awal, karena Firefox mengabaikan import map yang ditambahkan
// setelah modul atau preload mulai diunduh. Hash diperbarui lib/tools/bump-pins.py.
const map = document.createElement("script");
map.type = "importmap";
map.textContent = JSON.stringify({
    integrity: {
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.44/min/api.js": "sha384-hatg0yvsRPTGehJvWZQaqa+T14TMn+p2+wZBjnMzZrSFgtSL1UsFfpXohdKyhr10",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.44/min/storage.js": "sha384-2tZVW6UGqWQn4mAT60sS+MuNDR4wue/Ko7snxYMvbG8npqGu4Nhyq8ayXLzgx3oS",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.44/min/element.js": "sha384-QdRmS3UfvrnbrG6wLhQKCnzAMhN21ncpN8yTzUVpCpsih5wS546q8mWXAbYINveq",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.44/min/toast.js": "sha384-9uFUFRwtVN5umNb8Jn/Ew0AyahQ+CSPmuL79j1zQkVrS95oq0PK6a9cPJv0nc1KW"
    }
});
document.currentScript.after(map);
