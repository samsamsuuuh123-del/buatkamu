function cekNama(){

    let nama = document.getElementById("nama").value.trim();

    let benar = [
        "livya",
        "Livya",
        "livya devani",
        "Livya Devani",
        "Livya devani",
        "livya Devani"
    ];

    if(benar.includes(nama)){

        document.getElementById("formPage").classList.add("hidden");
        document.getElementById("birthdayPage").classList.remove("hidden");

        document.getElementById("ucapan").innerHTML =
        "🎉 Happy Birthday " + nama + " ❤️";

    }else{

        document.getElementById("error").innerHTML =
        "Maaf, kamu bukan orang yang dituju 😅";

    }

}