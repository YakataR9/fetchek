document.getElementById("loadUser").addEventListener("click", () => {
    fetch("https://jsonplaceholder.typicode.com/users/10")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(user => {
            console.log("ID:", user.id);
            console.log("Név:", user.name);
            console.log("Email:", user.email);
            console.log("Telefon:", user.phone);
            console.log("Weboldal:", user.website);
            console.log("Cég:", user.company.name);
            console.log("Cím:", user.address.city, user.address.street);
            console.log("Geo:", user.address.geo.lat, user.address.geo.lng);

            document.getElementById("userData").innerHTML = `
                <p><strong>ID:</strong> ${user.id}</p>
                <p><strong>Név:</strong> ${user.name}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Telefon:</strong> ${user.phone}</p>
                <p><strong>Weboldal:</strong> ${user.website}</p>
                <p><strong>Cég:</strong> ${user.company.name}</p>
                <p><strong>Cím:</strong> ${user.address.city}, ${user.address.street}</p>
                <p><strong>Geolokáció:</strong><br>
                   Lat: ${user.address.geo.lat}<br>
                   Lng: ${user.address.geo.lng}
                </p>
            `;
        })
        .catch(error => {
            console.error("Hiba történt:", error);
        });
});