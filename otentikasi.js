function prosesLogin() {
    const validUser = "abdulbasith";
    const validPass = "hilmy123";

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === validUser && password === validPass) {
        alert("Gokil abng, Lanjout");

        document.body.innerHTML = `
            <div style="
                height:100vh;
                display:flex;
                justify-content:center;
                align-items:center;
                font-family: Poppins, sans-serif;
                color:white;
                text-align:center;
            ">

                <div style="
                    animation: fadeIn 1.5s ease forwards;
                    opacity: 0;
                ">
                    <h1 style="font-size: 48px; margin:0;">✔ Login Sukses</h1>
                    <p style="font-size: 20px; margin-top:10px;">
                        Selamat datang, <strong>${username}</strong>!
                    </p>
                </div>

            </div>

            <style>
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            </style>
        `;

        return false;
    } else {
        alert("Login gagal! Periksa username atau password.");
        return false;
    }
}