
const careers = {

'Packaging Designer':{
salary:'INR 3L - 14L',
demand:'91%',
future:'Packaging industry is rapidly growing in FMCG, cosmetics and ecommerce.',
earning:'Freelancing, branding agencies, remote jobs and packaging studios.',
avoid:'Weak mockups, no print knowledge and copy paste portfolios.',
ai:'AI speeds up concepts but real packaging thinking remains valuable.',
roadmap:[
['Learn Print Systems','Understand CMYK, bleed and dielines.'],
['Create FMCG Projects','Build snack and cosmetic packaging.'],
['Portfolio','Create premium Behance mockups.'],
['Freelancing','Get clients through branding systems.']
]
},

'AI Engineer':{
salary:'INR 8L - 40L',
demand:'96%',
future:'AI is transforming almost every industry globally.',
earning:'Remote jobs, SaaS, automation and AI consulting.',
avoid:'Only watching tutorials and not building projects.',
ai:'This career directly builds future AI systems.',
roadmap:[
['Learn Python','Understand APIs and AI basics.'],
['Build Projects','Create AI assistants and automation systems.'],
['Deploy Tools','Host products publicly.'],
['Remote Jobs','Apply globally to startups.']
]
},

'Graphic Designer':{
salary:'INR 2L - 10L',
demand:'82%',
future:'Branding and digital communication continue growing globally.',
earning:'Freelancing, agency work and social media design.',
avoid:'Weak typography and generic portfolios.',
ai:'AI helps concepts but design thinking still matters.',
roadmap:[
['Learn Design','Hierarchy and typography systems.'],
['Social Media','Create marketing graphics.'],
['Portfolio','Build premium case studies.'],
['Clients','Get freelance and agency work.']
]
}

};

const select = document.getElementById('careerName');

Object.keys(careers).forEach(career=>{
const option = document.createElement('option');
option.value = career;
option.textContent = career;
select.appendChild(option);
});
