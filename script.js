const buton = document.getElementById("buton");
const nume = document.getElementById("nume");
const descriere = document.getElementById("descriere");
const educatie = document.getElementById("educatie");
const pasiuni = document.getElementById("pasiuni");
const poza = document.getElementById("poza");
const pagina = document.getElementById("pagina");

buton.addEventListener("click",function(){
	nume.textContent = "Ing. Puti Nicolas Denis";
	descriere.textContent ="DevOps Engineer";
	
	educatie.innerHTML = "<h2>Realizari</h2><p>Absolvent ETTI</p>";
	pasiuni.innerHTML = "<h2>Experiente</h2><p>Am participat la concursuri relevante</p>";
	
	poza.src ="images/poza2.jpg";
	poza.alt="poza alta viata";
	poza.style.opacity = "1";
	poza.style.border = "5px solid black";
	
	pagina.style.backgroundColor ="#ccc";
	pagina.style.fontFamily = "Arial, Helvetica, sans-serif"
});

const anNastere = document.getElementById("anNastere");
const anCurent = new Date().getFullYear();
const varsta = anCurent - parseInt(anNastere.textContent);

anNastere.onmouseover = function(){
	anNastere.textContent = varsta + "ani";
}

anNastere.onmouseover = function(){
	anNastere.textContent = anCurent - varsta;
}