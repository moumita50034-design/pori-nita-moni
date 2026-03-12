const audio = document.getElementById('bgMusic');
const statusText = document.getElementById('status');

function openAndPlay() {
    const envelope = document.getElementById('envelope');
    envelope.classList.toggle('open');
    
    // User click korar sathe sathe gan play hobe
    if (audio.paused) {
        audio.play().then(() => {
            statusText.innerText = "🎵 Now Playing: Mubarak Eid Mubarak";
        }).catch(err => {
            console.log("Play failed: ", err);
        });
    }
}

function showSalami(e) {
    e.stopPropagation(); // Khame click porbe na
    document.getElementById('salamiModal').style.display = 'flex';
}

function giveSalami(amount) {
    document.getElementById('salamiModal').style.display = 'none';
    alert("Eid Salami " + amount + " Taka Peyecho! Eid Mubarak!");
}