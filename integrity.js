// Import map berisi hash SRI modul CrootJS yang dipakai script.js (termasuk storage.js yang
// diimpor api.js): browser menolak modul yang isinya berubah di balik URL yang sama.
// Skrip klasik yang dimuat paling awal, karena Firefox mengabaikan import map yang ditambahkan
// setelah modul atau preload mulai diunduh. Hash diperbarui lib/tools/bump-pins.py.
const map = document.createElement("script");
map.type = "importmap";
map.textContent = JSON.stringify({
    integrity: {
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.44/min/api.js": "sha384-+cQUMvXQp7CzEhbZvzceX6f39jjOSSyfqbSDN1/TT7l3+CftFtcbSWXPjT296DQ9",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.44/min/storage.js": "sha384-Eairu94HWY29lwaajnLHA66Ri1zM9X4cE5A/txaI+6y/YIAHo7FaOHdq01D2s9L+",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.44/min/element.js": "sha384-oqbu9+BUePJ73Q2FSIiyR8aLox4iUvxavfIA+QU2w9i+aPa1Seh8JQiCA3kbsPFQ",
        "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.44/min/toast.js": "sha384-/JA24SGOtADM/5v27UbT/7lJFd/ZshN1Vqav5MeTRM3xw4VRG2k3kHITok2LebsA"
    }
});
document.currentScript.after(map);
