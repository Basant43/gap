
const form = document.getElementById('plannerForm');
const timeline = document.getElementById('timeline');

const careerTitle = document.getElementById('careerTitle');
const salaryRange = document.getElementById('salaryRange');
const demandPercent = document.getElementById('demandPercent');
const progressBar = document.getElementById('progressBar');

const futureScope = document.getElementById('futureScope');
const earningSources = document.getElementById('earningSources');
const avoidThings = document.getElementById('avoidThings');
const aiImpact = document.getElementById('aiImpact');

function generateCareer(){

const selectedCareer =
document.getElementById('careerName').value;

const data = careers[selectedCareer];

careerTitle.textContent = selectedCareer;
salaryRange.textContent = data.salary;
demandPercent.textContent = data.demand;
progressBar.style.width = data.demand;

futureScope.textContent = data.future;
earningSources.textContent = data.earning;
avoidThings.textContent = data.avoid;
aiImpact.textContent = data.ai;

timeline.innerHTML = '';

data.roadmap.forEach((phase,index)=>{

const item = document.createElement('div');

item.className = 'task';

item.innerHTML = `
<span class="task-time">${index + 1}</span>

<div>
<strong>${phase[0]}</strong>
<p>${phase[1]}</p>
</div>

<span class="task-tag">Career</span>
`;

timeline.appendChild(item);

});

}

form.addEventListener('submit',(e)=>{
e.preventDefault();
generateCareer();
});

generateCareer();
