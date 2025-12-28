function accept() {
    document.body.innerHTML = `
        <main style="
            max-width:600px;
            margin:auto;
            padding:80px 20px;
            text-align:center;
        ">
            <h1>Terima kasih.</h1>
            <p>
                Aku menghargai keberanianmu membaca ini sampai akhir.
                Apa pun jawabannya, aku senang bisa jujur.
            </p>
        </main>
    `;
}

function decline() {
    alert("Tidak apa-apa. Terima kasih sudah jujur.");
}