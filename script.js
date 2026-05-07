
// ================= AI WORDS =================

const aiWords = [
"therefore","however","furthermore",
"in conclusion","overall","thus","hence",
"analysis","significant","it is important"
];

// ================= ANALYZE =================

function analyze(){

let text = document.getElementById("text").value.toLowerCase();

if(text.length < 30){
alert("Kamida 30 belgi kiriting!");
return;
}

let aiScore = 0;
let suspiciousWords = [];

let sentences = text.split(".").filter(s => s.trim());

// ================= AI WORD CHECK =================

aiWords.forEach(w=>{
if(text.includes(w)){
aiScore += 15;
suspiciousWords.push(w);
}
});

// ================= STRUCTURE =================

let lengths = sentences.map(s => s.length);
let avg = lengths.reduce((a,b)=>a+b,0)/lengths.length;

let variance = 0;
lengths.forEach(l=>{
variance += Math.abs(l - avg);
});

if(variance < 50){
aiScore += 20;
}

// ================= VOCAB =================

let words = text.split(/\s+/);
let unique = new Set(words);

let diversity = unique.size / words.length;

if(diversity < 0.45){
aiScore += 20;
}

// ================= REPETITION =================

let freq = {};

words.forEach(w=>{
freq[w] = (freq[w] || 0) + 1;
});

for(let w in freq){
if(freq[w] > 6){
aiScore += 10;
}
}

// ================= FINAL =================

if(aiScore > 95) aiScore = 95;
if(aiScore < 5) aiScore = 5;

let human = 100 - aiScore;

// ================= UI =================

document.getElementById("ai").innerText = Math.round(aiScore) + "%";
document.getElementById("hu").innerText = Math.round(human) + "%";

document.getElementById("aiBar").style.width = aiScore + "%";
document.getElementById("huBar").style.width = human + "%";

// ================= HIGHLIGHT FUNCTION =================

let highlighted = text;

suspiciousWords.forEach(w=>{
let regex = new RegExp(w, "gi");
highlighted = highlighted.replace(regex, `<span class="highlight">${w}</span>`);
});

// ================= OUTPUT =================

document.getElementById("output").innerHTML = `

<p>🤖 AI tahlil yakunlandi</p>

<p>📊 AI: ${Math.round(aiScore)}%</p>
<p>🧑 Human: ${Math.round(human)}%</p>

<hr>

<p>⚠️ Shubhali so‘zlar:</p>
<ul>
${suspiciousWords.length > 0
? suspiciousWords.map(w=>`<li>🔴 ${w}</li>`).join("")
: "<li>🟢 topilmadi</li>"
}
</ul>

<hr>

<p>📄 Matn (highlight bilan):</p>
<p>${highlighted}</p>

`;

}

// ================= FILE LOADER =================

function loadFile(event){

let file = event.target.files[0];
let reader = new FileReader();

if(file.type === "application/pdf"){

reader.onload = function(){

let typed = new Uint8Array(this.result);

pdfjsLib.getDocument(typed).promise.then(pdf=>{

let pages = [];

for(let i=1;i<=pdf.numPages;i++){

pages.push(
pdf.getPage(i).then(page=>{
return page.getTextContent().then(c=>{
return c.items.map(x=>x.str).join(" ");
});
})
);

}

Promise.all(pages).then(t=>{
document.getElementById("text").value = t.join(" ");
});

});

};

reader.readAsArrayBuffer(file);

}else{

reader.onload = function(){
document.getElementById("text").value = reader.result;
};

reader.readAsText(file);

}

}

// ================= CLEAR =================

function clearAll(){
document.getElementById("text").value = "";
document.getElementById("output").innerHTML = "Natija shu yerda chiqadi...";
document.getElementById("ai").innerText = "0%";
document.getElementById("hu").innerText = "0%";
document.getElementById("aiBar").style.width = "0%";
document.getElementById("huBar").style.width = "0%";
}