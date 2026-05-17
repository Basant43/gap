
const assistantToggle = document.getElementById('assistantToggle');
const assistantBox = document.getElementById('assistantBox');
const assistantSend = document.getElementById('assistantSend');
const assistantInput = document.getElementById('assistantInput');
const assistantMessages = document.getElementById('assistantMessages');

assistantToggle.addEventListener('click',()=>{

assistantBox.style.display =
assistantBox.style.display === 'flex'
? 'none'
: 'flex';

});

const replies = {

salary:'AI, finance, cybersecurity and software careers currently pay very high salaries globally.',

portfolio:'Strong portfolios should show real practical projects and execution.',

freelance:'Freelancing grows faster with niche specialization and proof based work.',

roadmap:'Best roadmap is Learn → Build → Prove → Apply.',

default:'Focus on practical skills and real industry demand instead of random certificates.'

};

assistantSend.addEventListener('click',()=>{

const text = assistantInput.value.toLowerCase().trim();

if(!text) return;

assistantMessages.innerHTML += `
<div class="user-message">${text}</div>
`;

let reply = replies.default;

if(text.includes('salary')){
reply = replies.salary;
}

else if(text.includes('portfolio')){
reply = replies.portfolio;
}

else if(text.includes('freelance')){
reply = replies.freelance;
}

else if(text.includes('roadmap')){
reply = replies.roadmap;
}

setTimeout(()=>{

assistantMessages.innerHTML += `
<div class="bot-message">${reply}</div>
`;

assistantMessages.scrollTop =
assistantMessages.scrollHeight;

},500);

assistantInput.value = '';

});
