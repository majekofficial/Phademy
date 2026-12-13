

const TOOLS=[{"id":"basic-calculator","name":"Basic Calculator","cat":"Math","icon":"🧮","desc":"Brackets, percentages, exact fractions and calculation history."},{"id":"scientific-calculator","name":"Scientific Calculator","cat":"Math","icon":"π","desc":"Trigonometry, logarithms, powers, roots and factorials in Deg or Rad."},{"id":"gpa-calculator","name":"GPA Calculator","cat":"Student","icon":"🎓","desc":"Calculate semester GPA on a 5.0 scale using grades and credit units."},{"id":"cgpa-calculator","name":"CGPA Calculator","cat":"Student","icon":"🎓","desc":"Combine semester GPAs and credit units to calculate your cumulative GPA."},{"id":"grade-calculator","name":"Grade Calculator","cat":"Student","icon":"🎓","desc":"Convert points earned into a percentage of the total marks."},{"id":"final-grade-calculator","name":"Final Grade Calculator","cat":"Student","icon":"🎓","desc":"Find the exam score needed to reach your target course grade."},{"id":"study-time-calculator","name":"Study Time Calculator","cat":"Student","icon":"🎓","desc":"Share your revision time across subjects based on priorities."},{"id":"percentage-calculator","name":"Percentage Calculator","cat":"Math","icon":"∑","desc":"Find a percentage of a number with clear results and worked examples."},{"id":"fraction-calculator","name":"Fraction Calculator","cat":"Math","icon":"∑","desc":"Add, subtract, multiply and divide fractions with simplified answers."},{"id":"average-calculator","name":"Average Calculator","cat":"Math","icon":"∑","desc":"Find the mean of a number list and understand when to use the median."},{"id":"age-calculator","name":"Age Calculator","cat":"Time","icon":"◷","desc":"Find your exact age in years, months and days from your birth date."},{"id":"date-calculator","name":"Date Calculator","cat":"Time","icon":"◷","desc":"Find the calendar-day difference between two dates."},{"id":"time-duration-calculator","name":"Time Duration Calculator","cat":"Time","icon":"◷","desc":"Calculate hours and minutes between two times, including overnight."},{"id":"countdown-calculator","name":"Countdown Calculator","cat":"Time","icon":"◷","desc":"See the days remaining until an exam, trip or important date."},{"id":"savings-goal-calculator","name":"Savings Goal Calculator","cat":"Money","icon":"$","desc":"Calculate the monthly saving needed to reach your target; interest is not included."},{"id":"salary-calculator","name":"Salary Calculator","cat":"Money","icon":"$","desc":"Convert pay between yearly, monthly, weekly and daily amounts."},{"id":"discount-calculator","name":"Discount Calculator","cat":"Money","icon":"$","desc":"Find the amount saved and sale price after a percentage discount."},{"id":"tip-calculator","name":"Tip Calculator","cat":"Money","icon":"$","desc":"Calculate a tip, total bill and each person's share."},{"id":"tax-calculator","name":"Tax Calculator","cat":"Money","icon":"$","desc":"Calculate flat percentage tax and the total price after tax."},{"id":"currency-converter","name":"Currency Converter","cat":"Money","icon":"$","desc":"Convert currencies with your own exchange rate and optional fees."},{"id":"unit-converter","name":"Unit Converter","cat":"Everyday","icon":"◌","desc":"Convert common units of length, weight and other measurements."},{"id":"bmi-calculator","name":"BMI Calculator","cat":"Everyday","icon":"◌","desc":"Calculate BMI in metric or US units and view its category."},{"id":"algebra-solver","name":"Algebra Solver","cat":"Math","icon":"ƒ","desc":"Simplify, expand, factorise and solve supported algebra problems."},{"id":"linear-equation-calculator","name":"Linear Equation Calculator","cat":"Math","icon":"=","desc":"Solve one-variable linear equations with step-by-step working."},{"id":"quadratic-equation-calculator","name":"Quadratic Equation Calculator","cat":"Math","icon":"x²","desc":"Find quadratic roots, discriminant, vertex and graph."},{"id":"simultaneous-equations-calculator","name":"Simultaneous Equations Calculator","cat":"Math","icon":"⇄","desc":"Solve linear systems with substitution or elimination."},{"id":"change-of-subject-calculator","name":"Change the Subject of a Formula","cat":"Math","icon":"⇌","desc":"Rearrange a formula to make a chosen variable the subject."},{"id":"area-calculator","name":"Area Calculator","cat":"Math","icon":"▭","desc":"Calculate area for 11 common shapes using your preferred length unit."},{"id":"volume-calculator","name":"Volume Calculator","cat":"Math","icon":"▣","desc":"Calculate volume and surface area for common 3D shapes."},{"id":"slope-calculator","name":"Slope Calculator","cat":"Math","icon":"∠","desc":"Find the gradient and equation of a line from two points."},{"id":"calorie-calculator","name":"Calorie Calculator","cat":"Health","icon":"🔥","desc":"Estimate BMR and daily calorie needs from your details and activity."},{"id":"statistics-calculator","name":"Statistics Calculator","cat":"Math","icon":"σ","desc":"Calculate mean, median, mode, quartiles, variance and standard deviation."},{"id":"permutation-combination-calculator","name":"Permutation and Combination Calculator","cat":"Math","icon":"nCr","desc":"Calculate nPr, nCr and factorials for counting problems."},{"id":"sequence-calculator","name":"Sequence Calculator","cat":"Math","icon":"aₙ","desc":"Find terms and sums of arithmetic and geometric sequences."},{"id":"logarithm-calculator","name":"Logarithm Calculator","cat":"Math","icon":"log","desc":"Calculate logarithms to any valid base with change-of-base working."},{"id":"exponent-calculator","name":"Exponent Calculator","cat":"Math","icon":"xⁿ","desc":"Evaluate powers with positive, negative and fractional exponents."},{"id":"surd-calculator","name":"Surd Calculator","cat":"Math","icon":"√","desc":"Simplify surds and rationalise denominators with exact answers."},{"id":"matrix-calculator","name":"Matrix Calculator","cat":"Math","icon":"[ ]","desc":"Calculate matrix determinants, inverses, transposes and adjugates."},{"id":"inequality-calculator","name":"Inequality Calculator","cat":"Math","icon":"≤","desc":"Solve linear and quadratic inequalities with interval notation."},{"id":"word-problem-solver","name":"Word Problem Solver","cat":"Math","icon":"✎","desc":"Solve common age, ratio, speed, work-rate and cost word problems."},{"id":"motion-calculator","name":"Equations of Motion Calculator (SUVAT)","cat":"Physics","icon":"v","desc":"Solve SUVAT problems using any three known values."},{"id":"projectile-motion-calculator","name":"Projectile Motion Calculator","cat":"Physics","icon":"⤴","desc":"Calculate projectile range, flight time and maximum height."},{"id":"speed-distance-time-calculator","name":"Speed, Distance and Time Calculator","cat":"Physics","icon":"⏱","desc":"Find speed, distance or time from the other two values."},{"id":"force-calculator","name":"Force Calculator (Newton's Laws)","cat":"Physics","icon":"F","desc":"Calculate force, mass, acceleration, weight, friction and spring force."},{"id":"momentum-calculator","name":"Momentum and Impulse Calculator","cat":"Physics","icon":"p","desc":"Calculate momentum, impulse and collision velocity."},{"id":"work-energy-power-calculator","name":"Work, Energy and Power Calculator","cat":"Physics","icon":"J","desc":"Calculate work, power, kinetic energy and potential energy."},{"id":"density-pressure-calculator","name":"Density and Pressure Calculator","cat":"Physics","icon":"ρ","desc":"Calculate density, pressure, liquid pressure and upthrust."},{"id":"ohms-law-calculator","name":"Ohm's Law and Resistor Calculator","cat":"Physics","icon":"Ω","desc":"Calculate voltage, current, resistance and electrical power."},{"id":"wave-calculator","name":"Wave Speed Calculator","cat":"Physics","icon":"∿","desc":"Find wave speed, frequency or wavelength using v = fλ."},{"id":"heat-calculator","name":"Specific Heat Capacity Calculator","cat":"Physics","icon":"°C","desc":"Calculate heat energy, specific heat capacity and latent heat."},{"id":"gravitation-calculator","name":"Gravitation Calculator","cat":"Physics","icon":"G","desc":"Calculate gravitational force and field strength using Newton's law."},{"id":"lens-mirror-calculator","name":"Lens and Mirror Calculator","cat":"Physics","icon":"◐","desc":"Find focal length, image distance and magnification."},{"id":"simple-machines-calculator","name":"Simple Machines Calculator","cat":"Physics","icon":"⚙","desc":"Calculate mechanical advantage, velocity ratio and efficiency."},{"id":"trigonometry-calculator","name":"Trigonometry Calculator","cat":"Math","icon":"sin","desc":"Solve right-angled and general triangles, find sin, cos and tan, and use inverse trig."},{"id":"probability-calculator","name":"Probability Calculator","cat":"Math","icon":"P(A)","desc":"Single events, two events, binomial probability and Bayes' rule, with charts."},{"id":"coordinate-geometry-calculator","name":"Coordinate Geometry Calculator","cat":"Math","icon":"(x,y)","desc":"Circles, triangles, polygons, ratios on a line and distance from a point to a line."},{"id":"frequency-tables-calculator","name":"Frequency Tables Calculator","cat":"Math","icon":"fx","desc":"Build frequency tables from raw or grouped data with cumulative frequency, mean, median and charts."},{"id":"sound-echo-calculator","name":"Sound and Echo Calculator","cat":"Physics","icon":"♪","desc":"Echoes, speed of sound, thunder distance, Doppler effect, decibels and pipe resonance."},{"id":"electric-circuits-calculator","name":"Electric Circuits Calculator","cat":"Physics","icon":"⚡","desc":"Series and parallel circuits, voltage and current dividers, internal resistance and wire resistance."},{"id":"radioactivity-calculator","name":"Radioactivity Calculator","cat":"Physics","icon":"☢","desc":"Half-life decay, activity, carbon dating, nuclear decay equations and binding energy."},{"id":"refraction-calculator","name":"Refraction Calculator (Snell's Law)","cat":"Physics","icon":"n","desc":"Snell's law, critical angle, speed of light in a medium, apparent depth and slab shift, with a ray diagram."},{"id":"thermodynamics-calculator","name":"Thermodynamics Calculator","cat":"Physics","icon":"Q","desc":"First law, gas work in four processes with a P-V graph, engine efficiency and entropy change."},{"id":"mole-calculator","name":"Mole Calculator","cat":"Chemistry","icon":"mol","desc":"Convert between moles, mass, number of particles and gas volume for any formula."},{"id":"molarity-calculator","name":"Molarity Calculator","cat":"Chemistry","icon":"M","desc":"Find molarity, the mass to weigh out, or the volume needed, from a formula or molar mass."},{"id":"gas-laws-calculator","name":"Gas Laws Calculator","cat":"Chemistry","icon":"PV","desc":"Ideal gas law, Boyle's, Charles's, Gay-Lussac's, combined, Dalton's, Graham's laws and gas density."},{"id":"stoichiometry-calculator","name":"Stoichiometry Calculator","cat":"Chemistry","icon":"⇄","desc":"Balance an equation, then find the moles, mass and gas volume of every substance from one known amount."},{"id":"concentration-calculator","name":"Concentration Calculator","cat":"Chemistry","icon":"%","desc":"Convert g/L, mol/L, percent and ppm, and find molality and mole fraction."},{"id":"dilution-calculator","name":"Dilution Calculator","cat":"Chemistry","icon":"C₁V₁","desc":"C1V1 = C2V2, solvent to add, serial dilutions and mixing two solutions."},{"id":"ph-calculator","name":"pH Calculator","cat":"Chemistry","icon":"pH","desc":"pH, pOH and concentrations, strong and weak acids and bases, and buffers, with a pH scale."},{"id":"titration-calculator","name":"Titration Calculator","cat":"Chemistry","icon":"⚗","desc":"Unknown concentration from a titre, percent purity and titration curves with the equivalence point."},{"id":"empirical-formula-calculator","name":"Empirical Formula Calculator","cat":"Chemistry","icon":"CH₂","desc":"Find the simplest formula from percentages, masses or combustion analysis."},{"id":"molecular-formula-calculator","name":"Molecular Formula Calculator","cat":"Chemistry","icon":"C₆H₆","desc":"Turn an empirical formula or percent composition and a molar mass into the molecular formula."},{"id":"limiting-reagent-calculator","name":"Limiting Reagent Calculator","cat":"Chemistry","icon":"LR","desc":"Find the limiting reagent, the excess left over and the theoretical yield of every product."},{"id":"percentage-yield-calculator","name":"Percentage Yield Calculator","cat":"Chemistry","icon":"%Y","desc":"Percentage yield from actual and theoretical yield, or from a reaction equation and a reactant amount."}];
const $=s=>document.querySelector(s);
const num=v=>{const n=Number(v);return Number.isFinite(n)?n:null};
const fmt=(n,d=2)=>Number(n).toLocaleString(undefined,{maximumFractionDigits:d});
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1}
function reduce(n,d){if(d===0)return null;if(d<0){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
function parseFraction(s){const m=String(s).trim().match(/^(-?\d+)\s*\/\s*(-?\d+)$/);if(!m||Number(m[2])===0)return null;return {n:Number(m[1]),d:Number(m[2])}}
function setResult(v){const el=$('#result');if(el)el.innerHTML='<small>Result</small><strong>'+v+'</strong>'}
function calculate(slug,live){if(SOLVERS[slug])return SOLVERS[slug].run();
 const v=id=>num($('#'+id)?.value);
 let out='Enter valid values.';
 try {
  if(slug==='percentage-calculator'){const a=v('a'),b=v('b');if(a!==null&&b!==null)out=fmt(a*b/100)+' ('+fmt(b)+'% of '+fmt(a)+')';}
  else if(slug==='average-calculator'){const raw=($('#a')?.value||'').split(',').map(x=>Number(x.trim())).filter(Number.isFinite);if(raw.length)out=fmt(raw.reduce((a,b)=>a+b,0)/raw.length);}
  else if(slug==='grade-calculator'){const a=v('a'),b=v('b');if(a!==null&&b>0)out=fmt(a/b*100)+'%';}
  else if(slug==='discount-calculator'){const a=v('a'),b=v('b');if(a!==null&&b!==null&&a>=0){const saving=a*b/100;out='Save '+mfmt(saving)+' · Pay '+mfmt(a-saving);}}
  else if(slug==='tax-calculator'){const a=v('a'),b=v('b');if(a!==null&&b!==null&&a>=0){const tax=a*b/100;out='Tax '+mfmt(tax)+' · Total '+mfmt(a+tax);}}
  else if(slug==='tip-calculator'){const a=v('a'),b=v('b');if(a!==null&&b!==null&&a>=0){const tip=a*b/100,people=v('people')||1;out='Tip '+mfmt(tip)+' · Total '+mfmt(a+tip)+' · '+mfmt((a+tip)/people)+' each';}}
  else if(slug==='salary-calculator'){const a=v('a'),unit=$('#unit')?.value;if(a!==null&&a>=0){const y=unit==='year'?a:unit==='month'?a*12:a*52;out='Year '+mfmt(y)+' · Month '+mfmt(y/12)+' · Week '+mfmt(y/52)+' · Day '+mfmt(y/260);}}
  else if(slug==='savings-goal-calculator'){const goal=v('a'),saved=v('saved'),months=v('b');if(goal!==null&&saved!==null&&months>0)out='Save '+mfmt(Math.max(0,(goal-saved)/months))+' per month';}
  else if(slug==='age-calculator'){const raw=$('#a')?.value;if(raw){const birth=new Date(raw+'T00:00:00'),now=new Date();if(birth<=now){let y=now.getFullYear()-birth.getFullYear(),m=now.getMonth()-birth.getMonth(),d=now.getDate()-birth.getDate();if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}if(m<0){y--;m+=12;}out=y+' years, '+m+' months, '+d+' days';}}}
  else if(slug==='date-calculator'){const a=$('#a')?.value,b=$('#b')?.value;if(a&&b){const d1=new Date(a+'T00:00:00'),d2=new Date(b+'T00:00:00');out=Math.abs(Math.round((d2-d1)/86400000)).toLocaleString()+' days';}}
  else if(slug==='time-duration-calculator'){const a=$('#a')?.value,b=$('#b')?.value;if(a&&b){const [h1,m1]=a.split(':').map(Number),[h2,m2]=b.split(':').map(Number);let mins=h2*60+m2-(h1*60+m1);if(mins<0)mins+=1440;out=Math.floor(mins/60)+'h '+(mins%60)+'m';}}
  else if(slug==='countdown-calculator'){const raw=$('#a')?.value;if(raw){const target=new Date(raw+'T23:59:59'),now=new Date(),days=Math.ceil((target-now)/86400000);out=days>=0?days.toLocaleString()+' days remaining':Math.abs(days).toLocaleString()+' days ago';}}
  else if(slug==='currency-converter'){const a=v('a'),rate=v('b');if(a!==null&&rate!==null&&rate>=0)out=fmt(a*rate)+' target units';}
  else if(slug==='unit-converter'){const a=v('a'),u=$('#unit')?.value;if(a!==null){const map={'km-mi':.621371,'mi-km':1.609344,'kg-lb':2.2046226218,'lb-kg':.45359237,'m-ft':3.280839895,'ft-m':.3048,'cm-in':.3937007874,'in-cm':2.54};if(map[u])out=fmt(a*map[u],6);}}
  else if(slug==='bmi-calculator'){let hm,kg;const us=BMI.u==='us';if(us){hm=((v('hf')||0)*12+(v('hi')||0))*0.0254;kg=(v('w')||0)*0.45359237}else{hm=(v('h')||0)/100;kg=v('w')||0}
   if(hm>0&&kg>0){const bmi=kg/(hm*hm),cat=bmi<18.5?'Underweight':bmi<25?'Healthy range':bmi<30?'Overweight':'Obesity',lo=18.5*hm*hm,hi=24.9*hm*hm,age=v('age');
   const rg=us?fmt(lo/0.45359237,0)+'–'+fmt(hi/0.45359237,0)+' lb':fmt(lo,1)+'–'+fmt(hi,1)+' kg';
   out=fmt(bmi,1)+' · '+cat+'<span class="sub">Healthy weight for your height: '+rg+(age&&age<18?'<br>Under 18? BMI is read differently for young people. Ask a doctor.':'')+'</span>';}}
  else if(slug==='final-grade-calculator'){const current=v('a'),weight=v('w'),target=v('t');if(current!==null&&weight!==null&&target!==null&&weight>=0&&weight<100)out=fmt((target-current*(weight/100))/(1-weight/100),2)+'% needed';}
  else if(slug==='study-time-calculator'){const mins=v('a'),subjects=v('b');if(mins!==null&&subjects>0)out=fmt(mins/subjects,0)+' minutes per subject';}
  else if(slug==='gpa-calculator'){let p=0,c=0;document.querySelectorAll('#rows .row').forEach(r=>{const g=GR[r.querySelector('.gr').value],cr=Number(r.querySelector('.c').value);if(g!==undefined&&cr>0){p+=g*cr;c+=cr}});if(c)out=fmt(p/c,2)+'<span class="sub">'+fmt(c)+' credits · 5.0 scale</span>';}
  else if(slug==='cgpa-calculator'){let p=0,c=0;document.querySelectorAll('#rows .row').forEach(r=>{const g=r.querySelector('.p').value,cr=Number(r.querySelector('.c').value);if(g!==''&&Number.isFinite(Number(g))&&cr>0){p+=Number(g)*cr;c+=cr}});if(c)out=fmt(p/c,2)+'<span class="sub">'+fmt(c)+' credits</span>';}
  else if(slug==='fraction-calculator'){const x=parseFraction($('#a')?.value),y=parseFraction($('#b')?.value),op=$('#op')?.value;if(x&&y){let n,d;if(op==='+'){n=x.n*y.d+y.n*x.d;d=x.d*y.d;}else if(op==='-'){n=x.n*y.d-y.n*x.d;d=x.d*y.d;}else if(op==='×'){n=x.n*y.n;d=x.d*y.d;}else{if(y.n===0)throw Error('Cannot divide by zero');n=x.n*y.d;d=x.d*y.n;}const z=reduce(n,d);out=z[1]===1?String(z[0]):z[0]+'/'+z[1];}}
 } catch(e) { out=e.message||'Check your inputs.'; }
 if(live&&out==='Enter valid values.')out='—';setResult(out);
}
function card(t){return `<a class="card" href="${t.id}.html"><div class="icon">${t.icon}</div><h3>${t.name}</h3><p>${t.desc}</p><span class="arrow">Open tool →</span></a>`}
function initHome(){const grid=$('#tool-grid'),search=$('#search'),chips=$('#chips');if(!grid)return;let cat='All';['All','Student','Math','Physics','Chemistry','Health','Time','Money','Everyday'].forEach((x,i)=>{const b=document.createElement('button');b.className='chip'+(i===0?' active':'');b.textContent=x;b.onclick=()=>{cat=x;document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));b.classList.add('active');render()};chips.appendChild(b)});function render(){const q=(search.value||'').toLowerCase().trim();const arr=TOOLS.filter(t=>(cat==='All'||t.cat===cat)&&(!q||(t.name+' '+t.desc+' '+t.cat).toLowerCase().includes(q)));grid.innerHTML=arr.length?arr.map(card).join(''):'<div class="empty">No tools found. Try another search.</div>'}search.addEventListener('input',render);render()}
const GR={A:5,B:4,C:3,D:2,E:1,F:0},BMI={u:'m'};
const rowHTML=k=>k==='gpa'?'<div class="row"><input placeholder="Course (optional)" aria-label="Course"><input class="c" type="number" inputmode="decimal" min="0" placeholder="Credits" aria-label="Credits"><select class="gr" aria-label="Grade"><option value="">-</option>'+Object.keys(GR).map(x=>'<option>'+x+'</option>').join('')+'</select></div>':'<div class="row"><input placeholder="Semester (optional)" aria-label="Semester"><input class="p" type="number" inputmode="decimal" step="any" min="0" placeholder="GPA" aria-label="GPA"><input class="c" type="number" inputmode="decimal" min="0" placeholder="Credits" aria-label="Credits"></div>';
const rowsHTML=k=>'<div class="rows" id="rows"><div class="rowh"><span>'+(k==='gpa'?'Course':'Semester')+'</span><span>'+(k==='gpa'?'Credits':'GPA')+'</span><span>'+(k==='gpa'?'Grade':'Credits')+'</span></div>'+rowHTML(k).repeat(k==='gpa'?5:3)+'</div><div class="rowact"><button type="button" class="link" id="addrow">+ add more '+(k==='gpa'?'courses':'semesters')+'</button><button type="button" class="link" id="clear">Clear</button></div>'+(k==='gpa'?'<div class="hint">5.0 scale: A=5, B=4, C=3, D=2, E=1, F=0.</div>':'');
const bmiFields=()=>BMI.u==='us'?'<div class="two"><div class="field"><label for="hf">Height (ft)</label><input id="hf" type="number" inputmode="decimal" min="0"></div><div class="field"><label for="hi">Height (in)</label><input id="hi" type="number" inputmode="decimal" min="0"></div></div><div class="field"><label for="w">Weight (lb)</label><input id="w" type="number" inputmode="decimal" min="0"></div>':'<div class="field"><label for="h">Height (cm)</label><input id="h" type="number" inputmode="decimal" min="0"></div><div class="field"><label for="w">Weight (kg)</label><input id="w" type="number" inputmode="decimal" min="0"></div>';
const bmiHTML=()=>'<div class="tabs"><button type="button" class="tab on" data-u="m">Metric</button><button type="button" class="tab" data-u="us">US units</button></div><div class="field"><label for="age">Age (optional)</label><input id="age" type="number" inputmode="numeric" min="2" max="120"></div><div id="bu" class="fields">'+bmiFields()+'</div>';
function extra(slug,form){if(SOLVERS[slug]&&SOLVERS[slug].init)SOLVERS[slug].init(form);
 const live=()=>calculate(slug);
 if(slug==='gpa-calculator'||slug==='cgpa-calculator'){const k=slug[0]==='g'?'gpa':'cgpa',rows=$('#rows');
  $('#addrow').onclick=()=>{for(let i=0;i<3;i++)rows.insertAdjacentHTML('beforeend',rowHTML(k))};
  $('#clear').onclick=()=>{form.querySelectorAll('input').forEach(i=>i.value='');form.querySelectorAll('select').forEach(s=>s.value='');$('#result').innerHTML='<small>Result</small><strong>—</strong>'};
  form.addEventListener('input',live);form.addEventListener('change',e=>{if(e.target.tagName==='SELECT')live()})}
 if(slug==='bmi-calculator'){form.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{BMI.u=b.dataset.u;form.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===b));$('#bu').innerHTML=bmiFields();live()});form.addEventListener('input',live)}
}

function initTool(){const slug=document.body.dataset.slug;if(!slug)return;const t=TOOLS.find(x=>x.id===slug);if(!t)return;favInit(slug,t);const title=$('#tool-title');if(title)title.textContent=t.name;const desc=$('#tool-desc');if(desc)desc.textContent=t.desc;const form=$('#tool-form');if(!form)return;
 let fields='';if(SOLVERS[slug])fields=SOLVERS[slug].ui;
 const input=(id,label,type='number',placeholder='')=>`<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" ${placeholder?'placeholder="'+placeholder+'"':''}></div>`;
 if(slug==='percentage-calculator')fields=input('a','Number')+input('b','Percentage (%)');
 if(slug==='average-calculator')fields='<div class="field"><label for="a">Numbers</label><textarea id="a" rows="5" placeholder="10, 20, 30, 40"></textarea><div class="hint">Separate values with commas.</div></div>';
 if(slug==='grade-calculator')fields=input('a','Points earned')+input('b','Total points');
 if(slug==='discount-calculator')fields=input('a','Original price')+input('b','Discount (%)');
 if(slug==='tax-calculator')fields=input('a','Amount')+input('b','Tax (%)');
 if(slug==='tip-calculator')fields=input('a','Bill amount')+input('b','Tip (%)')+input('people','Number of people','number','1');
 if(slug==='salary-calculator')fields=input('a','Salary amount')+'<div class="field"><label for="unit">Paid</label><select id="unit"><option value="year">Yearly</option><option value="month">Monthly</option><option value="week">Weekly</option></select></div>';
 if(slug==='savings-goal-calculator')fields=input('a','Savings goal')+input('saved','Already saved','number','0')+input('b','Months remaining');
 if(slug==='age-calculator'||slug==='countdown-calculator')fields=input('a',slug==='age-calculator'?'Date of birth':'Target date','date');
 if(slug==='date-calculator')fields=input('a','Start date','date')+input('b','End date','date');
 if(slug==='time-duration-calculator')fields=input('a','Start time','time')+input('b','End time','time');
 if(slug==='currency-converter')fields=input('a','Amount')+input('b','Exchange rate','number','e.g. 1.08')+'<div class="hint">Rate means how many target-currency units equal 1 source-currency unit.</div>';
 if(slug==='unit-converter')fields=input('a','Value')+'<div class="field"><label for="unit">Conversion</label><select id="unit"><option value="km-mi">Kilometers → Miles</option><option value="mi-km">Miles → Kilometers</option><option value="kg-lb">Kilograms → Pounds</option><option value="lb-kg">Pounds → Kilograms</option><option value="m-ft">Meters → Feet</option><option value="ft-m">Feet → Meters</option><option value="cm-in">Centimeters → Inches</option><option value="in-cm">Inches → Centimeters</option></select></div>';
 if(slug==='bmi-calculator')fields=bmiHTML();
 if(slug==='final-grade-calculator')fields=input('a','Current grade (%)')+input('w','Current work weight (%)')+input('t','Target final grade (%)');
 if(slug==='study-time-calculator')fields=input('a','Available study time (minutes)')+input('b','Number of subjects');
 if(slug==='gpa-calculator')fields=rowsHTML('gpa');
 if(slug==='cgpa-calculator')fields=rowsHTML('cgpa');
 if(slug==='fraction-calculator')fields=input('a','Fraction 1','text','3/4')+input('b','Fraction 2','text','2/3')+'<div class="field"><label for="op">Operation</label><select id="op"><option>+</option><option>-</option><option>×</option><option>÷</option></select></div>';
 form.innerHTML=fields+'<button class="btn" type="button" id="calculate">Calculate</button><div class="rwrap"><div class="result" id="result" aria-live="polite"><small>Result</small><strong>—</strong></div>'+RICONS+'</div><div id="work" class="work"></div><div class="rep"><button type="button" class="link" id="report">🚩 Report a mistake</button></div>';
 $('#calculate').addEventListener('click',()=>calculate(slug));extra(slug,form);features(slug,form,t);
 form.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();calculate(slug)}})
}
const GA_ID='G-94F924B79M';
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const CURS=['₦','$','£','C$','A$','₹','R'];
let CUR=ls.get('cur')||(/-NG/i.test(navigator.language)?'₦':/-GB/i.test(navigator.language)?'£':/-IN/i.test(navigator.language)?'₹':/-ZA/i.test(navigator.language)?'R':'$');
const mfmt=n=>CUR+fmt(n);
const track=(n,p)=>{try{window.gtag&&gtag('event',n,p||{})}catch(e){}};
if(GA_ID){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});if(ls.get('consent')==='yes')gtag('consent','update',{analytics_storage:'granted'});gtag('js',new Date());const am=(matchMedia('(display-mode:standalone)').matches||navigator.standalone)?'installed_app':'browser';gtag('set','user_properties',{app_mode:am});gtag('config',GA_ID,{app_mode:am});const s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s)}
function theme(t){document.documentElement.dataset.theme=t;const b=$('#theme');if(b){b.innerHTML=t==='dark'?"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/></svg>":"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z\"/></svg>";b.title=t==='dark'?'Switch to light mode':'Switch to dark mode'}}
function initChrome(){
 theme(ls.get('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
 const tb=$('#theme');if(tb)tb.onclick=()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';ls.set('theme',n);theme(n)};
 const cs=$('#cur');if(cs){cs.innerHTML=CURS.map(c=>'<option'+(c===CUR?' selected':'')+'>'+c+'</option>').join('');cs.onchange=()=>{CUR=cs.value;ls.set('cur',CUR);const s=document.body.dataset.slug;if(s&&$('#tool-form'))calculate(s,true)}}
 const mb=$('#menubtn');if(mb){const m=document.createElement('div');m.id='menu';m.hidden=true;
  const groups=[...new Set(TOOLS.map(t=>t.cat))];
  m.innerHTML='<div class="container"><div class="subj"><a href="learn.html">📚 Learn</a><a href="practise.html">🎯 Practise</a><a href="library.html">📖 Library</a><a href="planner.html">🗓️ Planner</a><a href="mathematics.html">📐 Mathematics</a><a href="physics.html">⚛️ Physics</a><a href="chemistry.html">🧪 Chemistry</a></div><input id="msearch" class="search" placeholder="Search tools..." aria-label="Search tools"><div id="mlist"></div></div>';document.body.appendChild(m);
  const draw=q=>{q=(q||'').toLowerCase();$('#mlist').innerHTML=groups.map(g=>{const l=TOOLS.filter(t=>t.cat===g&&t.name.toLowerCase().includes(q));return l.length?'<h4>'+g+'</h4><div class="mg">'+l.map(t=>'<a href="'+t.id+'.html">'+t.icon+' '+t.name+'</a>').join('')+'</div>':''}).join('')||'<p class="hint">No tools found.</p>'};
  draw();$('#msearch').oninput=e=>draw(e.target.value);
  mb.onclick=()=>{m.hidden=!m.hidden;if(!m.hidden)$('#msearch').focus()}}
}
function features(slug,form,t){
 const cb=$('#calculate');if(cb)cb.style.display='none';
 const OPT=['age','saved','people','hi','msearch'];let tm;const live=()=>{if(SOLVERS[slug]){SOLVERS[slug].run();clearTimeout(tm);tm=setTimeout(()=>{const r=$('#result strong');if(r&&r.textContent.trim()!=='—')track('calculation',{tool:slug})},1200);return}const miss=[...form.querySelectorAll('input[id],textarea[id]')].some(e=>!OPT.includes(e.id)&&e.value.trim()==='');if(miss){setResult('—');return}calculate(slug,true);clearTimeout(tm);tm=setTimeout(()=>{const r=$('#result strong');if(r&&r.textContent!=='—')track('calculation',{tool:slug})},1200)};
 form.addEventListener('input',live);form.addEventListener('change',e=>{if(e.target.tagName==='SELECT')live()});
 const q=new URLSearchParams(location.search);
 if(q.get('u')==='us'){const b=form.querySelector('.tab[data-u=us]');if(b)b.click()}
 q.forEach((v,k)=>{const e=document.getElementById(k);if(e&&k!=='u'&&'value' in e)e.value=v});
 if([...q.keys()].length){calculate(slug,true);q.forEach((v,k)=>{const e=document.getElementById(k);if(e&&k!=='u'&&'value' in e)e.value=v});calculate(slug,true)}
 const txt=()=>$('#result strong').innerText.replace(/\n+/g,' · ');
 const flash=(b,m)=>{const o=b.textContent;b.textContent=m;setTimeout(()=>b.textContent=o,1600)};
 const copy=s=>(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).catch(()=>{const a=document.createElement('textarea');a.value=s;document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();if(!ok)throw 0});
 exportUI(slug,form,t,txt,flash,copy);
 track('tool_view',{tool:slug});
}








































/*PHADEMY-NEW*/
const M=(()=>{
const BI=BigInt,gcdB=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a},lcmB=(a,b)=>a/gcdB(a,b)*b;
class Q{constructor(n,d=1n){n=BI(n);d=BI(d);if(d<0n){n=-n;d=-d}const g=gcdB(n,d)||1n;this.n=n/g;this.d=d/g}
 add(o){return new Q(this.n*o.d+o.n*this.d,this.d*o.d)}sub(o){return new Q(this.n*o.d-o.n*this.d,this.d*o.d)}
 mul(o){return new Q(this.n*o.n,this.d*o.d)}div(o){return new Q(this.n*o.d,this.d*o.n)}neg(){return new Q(-this.n,this.d)}
 z(){return this.n===0n}isInt(){return this.d===1n}isOne(){return this.n===1n&&this.d===1n}val(){return Number(this.n)/Number(this.d)}
 cmp(o){const x=this.n*o.d-o.n*this.d;return x<0n?-1:x>0n?1:0}abs(){return this.n<0n?this.neg():this}
 toString(){return this.d===1n?String(this.n):this.n+'/'+this.d}}
const Q0=new Q(0n),Q1=new Q(1n),QM=new Q(-1n);
const dq=x=>String(x).replace(/-/g,'−');
const qIn=s=>{s=String(s).trim().replace(/\u2212/g,'-');let m=s.match(/^([-+]?\d+)\s*\/\s*(\d+)$/);if(m)return BI(m[2])===0n?null:new Q(BI(m[1]),BI(m[2]));
 const em=s.match(/^(.*?)[eE]([-+]?\d{1,3})$/);let ex=0;if(em&&em[1]){s=em[1];ex=+em[2]}if(!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s))return null;const neg=s[0]==='-';s=s.replace(/^[-+]/,'');const[a,b='']=s.split('.');let q=new Q(BI((a||'0')+b),10n**BI(b.length));if(ex>0)q=q.mul(new Q(10n**BI(ex)));else if(ex<0)q=q.div(new Q(10n**BI(-ex)));return neg?q.neg():q};
const rnd=(x,p=4)=>{if(!isFinite(x))return String(x);const s=(+x.toFixed(p)).toString();return s==='-0'?'0':s.replace('-','−')};
// ---- monomials & polynomials (Map key -> Q) ----
const mono=k=>k?k.split('|').map(p=>[p[0],+p.slice(1)]):[];
const mkey=m=>m.filter(e=>e[1]>0).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(e=>e[0]+e[1]).join('|');
const kmul=(a,b)=>{const m=new Map(mono(a));for(const[v,e]of mono(b))m.set(v,(m.get(v)||0)+e);return mkey([...m])};
const kdiv=(a,b)=>{const m=new Map(mono(a));for(const[v,e]of mono(b)){const x=(m.get(v)||0)-e;if(x<0)return null;m.set(v,x)}return mkey([...m])};
const kdeg=k=>mono(k).reduce((s,e)=>s+e[1],0),kexp=(k,v)=>{for(const[x,e]of mono(k))if(x===v)return e;return 0};
const cmpK=(a,b)=>{const A=Object.fromEntries(mono(a)),B=Object.fromEntries(mono(b));for(const v of[...new Set([...Object.keys(A),...Object.keys(B)])].sort()){const d=(A[v]||0)-(B[v]||0);if(d)return d}return 0};
const pnum=q=>new Map(q.z()?[]:[['',q]]);
const pAdd=(a,b,s=1)=>{const r=new Map(a);for(const[k,v]of b){const w=s<0?v.neg():v,o=r.get(k),x=o?o.add(w):w;x.z()?r.delete(k):r.set(k,x)}return r};
const pMul=(a,b)=>{const r=new Map();for(const[ka,va]of a)for(const[kb,vb]of b){const k=kmul(ka,kb),v=va.mul(vb),o=r.get(k),x=o?o.add(v):v;x.z()?r.delete(k):r.set(k,x)}return r};
const pScale=(a,q)=>{const r=new Map();if(!q.z())for(const[k,v]of a)r.set(k,v.mul(q));return r};
const pIsConst=a=>a.size===0||(a.size===1&&a.has('')),pConst=a=>a.get('')||Q0;
const pVars=a=>{const s=new Set();for(const k of a.keys())for(const[v]of mono(k))s.add(v);return[...s].sort()};
const pDeg=(a,v)=>{let d=0;for(const k of a.keys())d=Math.max(d,v?kexp(k,v):kdeg(k));return d};
const pCoef=(a,v,i)=>{const r=new Map();for(const[k,c]of a){let e=0;const rest=[];for(const[x,n]of mono(k)){if(x===v)e=n;else rest.push([x,n])}if(e===i)r.set(mkey(rest),c)}return r};
const okeys=p=>[...p.keys()].sort((a,b)=>kdeg(b)-kdeg(a)||cmpK(b,a));
const lead=p=>okeys(p)[0];
function pDivExact(n,d){if(!d.size)return null;let r=new Map(n),q=new Map();const ld=lead(d),cd=d.get(ld);
 for(let g=0;g<400&&r.size;g++){const lr=lead(r),m=kdiv(lr,ld);if(m===null)return null;const t=new Map([[m,r.get(lr).div(cd)]]);q=pAdd(q,t);r=pAdd(r,pMul(t,d),-1)}return r.size?null:q}
function pContent(p){if(!p.size)return{c:Q1,prim:p};let g=0n,l=1n;for(const v of p.values()){g=gcdB(g,v.n);l=lcmB(l,v.d)}const c=new Q(g,l);return{c,prim:pScale(p,Q1.div(c))}}
function pMonoGcd(...ps){let m=null;for(const p of ps)for(const k of p.keys()){const o=Object.fromEntries(mono(k));if(!m)m=o;else for(const v of Object.keys(m))m[v]=Math.min(m[v],o[v]||0)}return mkey(Object.entries(m||{}))}
const pDivMono=(p,g)=>{const r=new Map();for(const[k,c]of p)r.set(kdiv(k,g),c);return r};
const qPow=(q,e)=>{let r=Q1;for(let i=0;i<e;i++)r=r.mul(q);return r};
function pEval(p,m){let s=Q0;for(const[k,c]of p){let t=c;for(const[v,e]of mono(k)){if(!m[v])return null;t=t.mul(qPow(m[v],e))}s=s.add(t)}return s}
const tidy=p=>{const{prim}=pContent(p);if(!prim.size)return prim;const k=okeys(prim)[0];return prim.get(k).n<0n?pScale(prim,QM):prim};
// ---- rational functions ----
const R=(n,d=pnum(Q1))=>({n,d});
const rAdd=(a,b,s=1)=>R(pAdd(pMul(a.n,b.d),pMul(b.n,a.d),s),pMul(a.d,b.d));
const rMul=(a,b)=>R(pMul(a.n,b.n),pMul(a.d,b.d));
const rDiv=(a,b)=>{if(!b.n.size)throw new Error('Division by zero is not allowed.');return R(pMul(a.n,b.d),pMul(a.d,b.n))};
const rNeg=a=>R(pScale(a.n,QM),a.d);
const rPow=(a,e)=>{if(e<0){a=rDiv(R(pnum(Q1)),a);e=-e}let r=R(pnum(Q1));for(let i=0;i<e;i++)r=rMul(r,a);return r};
function rNorm(r){let{n,d}=r;if(!n.size)return R(n,pnum(Q1));
 if(!pIsConst(d)){let q=pDivExact(n,d);if(q)return R(q,pnum(Q1))}
 if(!pIsConst(n)){const q=pDivExact(d,n);if(q)return R(pnum(Q1),q)}
 const g=pMonoGcd(n,d);if(g){n=pDivMono(n,g);d=pDivMono(d,g)}
 const cn=pContent(n),cd=pContent(d),k=cn.c.div(cd.c);n=pScale(cn.prim,new Q(k.n));d=pScale(cd.prim,new Q(k.d));
 if(d.get(lead(d)).n<0n){n=pScale(n,QM);d=pScale(d,QM)}return R(n,d)}
// ---- printing ----
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=n=>String(n).split('').map(c=>SUP[+c]).join('');
const mStr=k=>mono(k).map(([v,e])=>v+(e>1?sup(e):'')).join('');
function pStr(p){if(!p.size)return'0';let ks=okeys(p);if(ks.length>1&&p.get(ks[0]).n<0n){const j=ks.findIndex(k=>p.get(k).n>0n);if(j>0)ks=[ks[j],...ks.filter((_,i)=>i!==j)]}let s='';ks.forEach((k,i)=>{const c=p.get(k),neg=c.n<0n,a=c.abs(),m=mStr(k);
 const t=!m?String(a):(a.isOne()?'':a.isInt()?String(a.n):'('+a+')')+m;s+=i===0?(neg?'−':'')+t:(neg?' − ':' + ')+t});return s}
const wrap=p=>p.size>1?'('+pStr(p)+')':pStr(p);
const isOne=p=>pIsConst(p)&&pConst(p).isOne();
function rStr(r){r=rNorm(r);return isOne(r.d)?pStr(r.n):wrap(r.n)+' / '+wrap(r.d)}
const rVars=(...rs)=>[...new Set(rs.flatMap(r=>[...pVars(r.n),...pVars(r.d)]))].filter(v=>v!=='π').sort();
// ---- parser ----
const E=m=>new Error(m);
function parseTokens(T){let i=0;
 const expr=()=>{let r=term();while(T[i]==='+'||T[i]==='-'){const o=T[i++];r=rAdd(r,term(),o==='-'?-1:1)}return r};
 const term=()=>{let r=unary();for(;;){const t=T[i];if(t==='*'||t==='/'){i++;const u=unary();r=t==='*'?rMul(r,u):rDiv(r,u)}else if(t&&(t==='('||t==='pi'||/^[a-zA-Z]$/.test(t)))r=rMul(r,power());else break}return r};
 const unary=()=>{if(T[i]==='-'){i++;return rNeg(unary())}if(T[i]==='+'){i++;return unary()}return power()};
 const power=()=>{const b=atom();if(T[i]==='^'){i++;let sg=1;if(T[i]==='-'){sg=-1;i++}else if(T[i]==='+')i++;const e=atom();
  if(!pIsConst(e.n)||!pIsConst(e.d))throw E('Powers must be whole numbers, like x^2.');const q=pConst(e.n).div(pConst(e.d));
  if(!q.isInt()||Math.abs(Number(q.n))>20)throw E('Powers must be whole numbers up to 20.');return rPow(b,sg*Number(q.n))}return b};
 const atom=()=>{const t=T[i++];if(t===undefined)throw E('The expression ends too early.');
  if(t==='(' ){const r=expr();if(T[i++]!==')')throw E('A bracket is not closed.');return r}
  if(/^(\d+\.?\d*|\.\d+)$/.test(t))return R(pnum(qIn(t)));
  if(t==='pi')return R(new Map([['π1',Q1]]));if(/^[a-zA-Z]$/.test(t))return R(new Map([[t+'1',Q1]]));
  throw E('I did not expect "'+t+'" there.')};
 const r=expr();if(i<T.length)throw E('I did not expect "'+T[i]+'" there.');return r}
function tokenize(src){const s=String(src).replace(/\*\*/g,'^').replace(/[\u2212\u2013\u2014]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/²/g,'^2').replace(/³/g,'^3').replace(/π/g,'pi').replace(/\s+/g,'');
 const T=s.match(/\d+\.?\d*|\.\d+|pi|[a-zA-Z]|[-+*/^()=]|[^]/g)||[];for(const t of T)if(!/^(\d+\.?\d*|\.\d+|pi|[a-zA-Z]|[-+*/^()=])$/.test(t))throw E('I can not read the symbol "'+t+'".');return T}
const parseR=s=>{const T=tokenize(s);if(T.includes('='))throw E('Use only one expression here.');if(!T.length)throw E('Type something first.');return parseTokens(T)};
function parseEq(s){const T=tokenize(s),k=T.indexOf('=');if(k<0||T.indexOf('=',k+1)>=0)throw E('An equation needs exactly one = sign.');if(!k||k===T.length-1)throw E('Both sides of = need something.');return{l:parseTokens(T.slice(0,k)),r:parseTokens(T.slice(k+1))}}
// ---- factorising ----
function ratRoot(c){ // c: ascending Q coefficients (deg>=1), returns Q root or null
 let L=1n;for(const x of c)L=lcmB(L,x.d);const a=c.map(x=>x.n*(L/x.d));if(a[0]===0n)return Q0;
 const p0=a[0]<0n?-a[0]:a[0],pn=a[a.length-1]<0n?-a[a.length-1]:a[a.length-1];if(p0>10n**12n||pn>10n**12n)return null;
 const divs=n=>{const r=[],N=Number(n);for(let i=1;i*i<=N;i++)if(N%i===0){r.push(BI(i));if(i*i!==N)r.push(BI(N/i))}return r};
 for(const q of divs(pn))for(const p of divs(p0))for(const s of[1n,-1n]){const x=new Q(s*p,q);let v=Q0;for(let i=c.length-1;i>=0;i--)v=v.mul(x).add(c[i]);if(v.z())return x}return null}
const uniCoefs=(P,v)=>{const d=pDeg(P,v),c=[];for(let i=0;i<=d;i++)c.push(pConst(pCoef(P,v,i)));return c};
function factorP(P){if(!P.size)return'0';const k0=lead(P),sg=P.get(k0).n<0n?QM:Q1;let{c,prim}=pContent(P);c=c.mul(sg);prim=pScale(prim,sg);
 const g=pMonoGcd(prim);if(g)prim=pDivMono(prim,g);const fs=[],vs=pVars(prim);
 if(vs.length===1){const v=vs[0];for(let t=0;t<30&&pDeg(prim,v)>=2;t++){const x=ratRoot(uniCoefs(prim,v));if(x===null)break;
  const f=new Map([[v+'1',new Q(x.d)],...(x.z()?[]:[['',x.n<0n?new Q(-x.n):new Q(-x.n)]])]);if(!x.z())f.set('',new Q(-x.n));
  const qt=pDivExact(prim,f);if(!qt)break;prim=qt;const pc=pContent(prim);c=c.mul(pc.c);prim=pc.prim;fs.push(pStr(f))}}
 const cnt={};fs.forEach(f=>cnt[f]=(cnt[f]||0)+1);
 let s=c.isOne()?'':c.n===-1n&&c.isInt()?'−':c.isInt()?String(c.n).replace('-','−'):'('+dq(c)+')';s+=mStr(g);
 for(const f of Object.keys(cnt))s+='('+f+')'+(cnt[f]>1?sup(cnt[f]):'');
 if(!isOne(R(prim)))s+=(prim.size>1&&(s||g)?'('+pStr(prim)+')':pStr(prim));else if(!s)s='1';return s}
const factorR=r=>{r=rNorm(r);return isOne(r.d)?factorP(r.n):'('+factorP(r.n)+') / ('+factorP(r.d)+')'};
// ---- quadratics (numeric, exact) ----
function sqrtSimp(m){if(m===0n)return[0n,1n];if(m<2n**52n){const t=BI(Math.round(Math.sqrt(Number(m))));if(t*t===m)return[t,1n]}let s=1n,r=m;for(let p=2n;p*p<=r&&p<100000n;p++)while(r%(p*p)===0n){r/=p*p;s*=p}return[s,r]}
function pmStr(u,w,r,im){const rad=r===1n?'':'√'+r,core=(im?'i':'')+rad,L=lcmB(u.d,w.d),pn=u.n*(L/u.d),wn=w.n*(L/w.d);
 const t=(wn===1n&&core?'':String(wn))+core,num=pn===0n?'±'+t:String(pn).replace('-','−')+' ± '+t;return L===1n?num:(pn===0n?num+' / '+L:'('+num+') / '+L)}
function quadNum(a,b,c){const D=b.mul(b).sub(new Q(4n).mul(a).mul(c)),two=a.mul(new Q(2n)),u=b.neg().div(two),out={D,roots:[],kind:'',main:'',approx:''};
 if(D.z()){out.kind='double';out.roots=[{rhs:dq(u),re:u.val(),im:0}];out.main=dq(u);out.approx=u.isInt()?'':rnd(u.val());return out}
 const neg=D.n<0n,[s,r]=sqrtSimp((neg?-D.n:D.n)*D.d),w=new Q(s,D.d).div(two).abs();
 if(!neg&&r===1n){const x1=u.add(w),x2=u.sub(w);out.kind='rational';out.roots=[x2,x1].sort((p,q)=>p.cmp(q)).map(x=>({rhs:dq(x),re:x.val(),im:0}));out.main=out.roots.map(x=>x.rhs).join(' or ')}
 else{const rt=Math.sqrt(Number(r)),wf=w.val()*rt;out.kind=neg?'complex':'surd';
  out.main=pmStr(u,w,r,neg);const rhs=out.main;out.roots=[{rhs:rhs.replace('±','+'),re:u.val(),im:neg?wf:0,v:neg?0:u.val()+wf,pm:true},{rhs:rhs.replace('±','−'),re:u.val(),im:neg?-wf:0,v:neg?0:u.val()-wf}];
  out.approx=neg?rnd(u.val())+' ± '+rnd(wf)+'i':rnd(u.val()+wf)+' or '+rnd(u.val()-wf)}return out}
function durand(c){const n=c.length-1,a=c.map(x=>x/c[n]);let z=[];for(let k=0;k<n;k++){const ang=2*Math.PI*k/n+.4,r=1+Math.max(...a.slice(0,n).map(Math.abs));z.push([r*Math.cos(ang),r*Math.sin(ang)])}
 const mul=(p,q)=>[p[0]*q[0]-p[1]*q[1],p[0]*q[1]+p[1]*q[0]],sub=(p,q)=>[p[0]-q[0],p[1]-q[1]],div=(p,q)=>{const d=q[0]*q[0]+q[1]*q[1];return[(p[0]*q[0]+p[1]*q[1])/d,(p[1]*q[0]-p[0]*q[1])/d]};
 for(let it=0;it<500;it++){z=z.map((zi,i)=>{let f=[1,0];for(let j=n-1;j>=0;j--)f=mul(f,zi),f[0]+=a[j];let den=[1,0];z.forEach((zj,j)=>{if(j!==i)den=mul(den,sub(zi,zj))});return sub(zi,div(f,den))})}return z}
// ---- equation solving ----
function solveFor(l,r,v){const P0=pAdd(pMul(l.n,r.d),pMul(r.n,l.d),-1),steps=[],res={P:P0,v,steps,sols:[],main:'',approx:'',check:[],kind:''};
 const nl=rNorm(l),nr=rNorm(r);steps.push(`Start with: ⟦${rStr(nl)} = ${rStr(nr)}⟧`);
 if(!isOne(nl.d)||!isOne(nr.d))steps.push('Multiply both sides to clear the fractions.');
 if(!P0.size){res.main='Every value works (both sides are always equal).';res.kind='all';return res}
 if(pDeg(P0,v)===0){res.main=pIsConst(P0)?'No solution (the two sides can never be equal).':`This equation does not contain ${v}.`;res.kind='none';return res}
 const P=tidy(P0),deg=pDeg(P,v);steps.push(`Bring everything to one side: ⟦${pStr(P)} = 0⟧`);
 const cs=A=>pIsConst(A)?(q=>q.isOne()?'':q.n===-1n&&q.isInt()?'−':q.isInt()?dq(q.n):'('+dq(q)+')')(pConst(A)):wrap(A);
 const sg=B=>{if(!B.size)return'';const s=pStr(B);return B.size===1?(s[0]==='−'?' − '+s.slice(1):' + '+s):' + ('+s+')'};
 const num1=pVars(P).length===1;
 if(deg===1){const A=pCoef(P,v,1),B=pCoef(P,v,0);steps.push(`Collect the ⟦${v}⟧ terms: ⟦${cs(A)}${v}${sg(B)} = 0⟧`);steps.push(`Move the other terms across: ⟦${cs(A)}${v} = ${pStr(pScale(B,QM))}⟧`);
  const sol=rNorm(R(pScale(B,QM),A)),rhs=rStr(sol);if(!isOne(R(A)))steps.push(`Divide both sides by ⟦${pIsConst(A)?dq(pConst(A)):wrap(A)}⟧: ⟦${v} = ${rhs}⟧`);
  res.kind='linear';let val=null;if(num1&&pIsConst(sol.n)&&pIsConst(sol.d)){val=pConst(sol.n).div(pConst(sol.d));res.approx=val.isInt()?'':rnd(val.val());res.sols.push({rhs,re:val.val(),im:0,q:val});
   const a=pEval(l.n,{[v]:val}),b=pEval(l.d,{[v]:val}),c=pEval(r.n,{[v]:val}),d=pEval(r.d,{[v]:val});if(a&&c&&b&&d&&!b.z()&&!d.z()){const L=a.div(b),Rr=c.div(d);if(L.cmp(Rr)===0)res.check.push(`Check: left side = ${dq(L)} and right side = ${dq(Rr)} ✓`)}}
  else res.sols.push({rhs});res.main=`${v} = ${rhs}`;return res}
 if(deg===2){const A=pCoef(P,v,2),B=pCoef(P,v,1),C=pCoef(P,v,0);
  if(pIsConst(A)&&pIsConst(B)&&pIsConst(C)&&num1){const a=pConst(A),b=pConst(B),c=pConst(C),qn=quadNum(a,b,c);
   steps.push(`This is a quadratic in ⟦${v}⟧, with ⟦a = ${dq(a)}⟧, ⟦b = ${dq(b)}⟧, ⟦c = ${dq(c)}⟧`);steps.push(`Discriminant: ⟦b² − 4ac = ${dq(b.mul(b))} − 4(${dq(a)})(${dq(c)}) = ${dq(qn.D)}⟧`);
   steps.push(qn.D.z()?`The discriminant is 0, so there is one repeated root: ⟦${v} = −b / 2a⟧`:qn.D.n>0n?`The discriminant is positive, so there are two real roots: ⟦${v} = (−b ± √D) / 2a⟧`:`The discriminant is negative, so there are no real roots, only complex ones: ⟦${v} = (−b ± √D) / 2a⟧`);steps.push(`Substitute the values: ⟦${v} = (−(${dq(b)}) ± √(${dq(qn.D)})) / 2(${dq(a)})⟧`);
   res.kind=qn.kind;res.sols=qn.roots;res.approx=qn.approx;
   res.main=qn.kind==='rational'?qn.roots.map(x=>`${v} = ${x.rhs}`).join(' or '):`${v} = ${qn.main}`;res.note=qn.kind==='complex'?'No real solutions (the roots are complex numbers)':qn.kind==='double'?'Repeated root (the curve just touches the x-axis)':'';steps.push(`So: ⟦${res.main}⟧`);
   if(qn.kind==='rational'||qn.kind==='double'){for(const x of qn.roots){const q=qIn(x.rhs);if(q){const a2=pEval(l.n,{[v]:q}),b2=pEval(l.d,{[v]:q}),c2=pEval(r.n,{[v]:q}),d2=pEval(r.d,{[v]:q});if(a2&&c2&&b2&&d2&&!b2.z()&&!d2.z()&&a2.div(b2).cmp(c2.div(d2))===0)res.check.push(`Check ${v} = ${x.rhs}: left side = right side = ${dq(a2.div(b2))} ✓`)}}}
   else if(qn.kind==='surd')steps.push('The root is not a whole number or fraction, so it is left as an exact surd (a decimal is shown too).');
   return res}
  if(!pIsConst(A)||true){res.kind='symbolic';steps.push(`This is a quadratic in ⟦${v}⟧, with ⟦a = ${pStr(A)}⟧, ⟦b = ${pStr(B)||'0'}⟧, ⟦c = ${pStr(C)}⟧`);
   let rhs;if(!B.size){rhs='±√('+rStr(R(pScale(C,QM),A))+')';steps.push(`There is no ${v} term, so ⟦${v}² = ${rStr(R(pScale(C,QM),A))}⟧`);steps.push(`Take the square root of both sides: ⟦${v} = ${rhs}⟧`)}
   else{const D=pAdd(pMul(B,B),pScale(pMul(A,C),new Q(4n)),-1),A2=pScale(A,new Q(2n));rhs='('+pStr(pScale(B,QM))+' ± √('+pStr(D)+')) / '+wrap(A2);steps.push(`Use the quadratic formula: ⟦${v} = (−b ± √(b² − 4ac)) / 2a⟧`);steps.push(`Substitute: ⟦${v} = ${rhs}⟧`)}
   res.sols=[{rhs:rhs.replace('±','+')},{rhs:rhs.replace('±','−')}];res.main=`${v} = ${rhs}`;return res}}
 if(num1){const c=uniCoefs(P,v);steps.push(`This is a degree-${deg} equation. Look for whole-number or fraction roots using the rational root test.`);
  let cur=c.slice();const roots=[];let tries=0;while(cur.length>3&&tries++<20){const x=ratRoot(cur);if(x===null)break;roots.push(x);
   const n=cur.length-1,q=new Array(n);let carry=Q0;for(let i=n;i>=1;i--){carry=cur[i].add(carry.mul(x));q[i-1]=carry}cur=q;steps.push(`⟦${v} = ${dq(x)}⟧ is a root, so ⟦(${pStr(new Map([[v+'1',Q1],...(x.z()?[]:[['',x.neg()]])]))})⟧ is a factor.`)}
  let items=roots.map(x=>({rhs:dq(x),re:x.val(),im:0,q:x}));
  if(cur.length===3){const qn=quadNum(cur[2],cur[1],cur[0]);steps.push(`The remaining quadratic gives: ⟦${v} = ${qn.main}⟧`);items=items.concat(qn.roots.filter(x=>!x.pm||true))}
  else if(cur.length===2){const x=cur[0].neg().div(cur[1]);items.push({rhs:dq(x),re:x.val(),im:0,q:x})}
  else if(cur.length>3){const z=durand(cur.map(x=>x.val()));steps.push('The remaining roots are not simple fractions, so they are found numerically.');z.forEach(p=>{if(Math.abs(p[1])<1e-7)items.push({rhs:rnd(p[0],6),re:p[0],im:0,approxOnly:true})})}
  res.kind='poly';res.sols=items;res.main=items.map(x=>`${v} = ${x.rhs}`).join(' or ');res.approx=items.some(x=>x.approxOnly)?'approximate real roots':'';if(!items.length)res.main='No real solutions.';return res}
 throw E('I can solve equations up to degree 2 with several letters, and higher degrees with one letter.')}
// ---- linear systems ----
function solveSys(lines){const eqs=lines.map(s=>{const{l,r}=parseEq(s);return pAdd(pMul(l.n,r.d),pMul(r.n,l.d),-1)});
 const vars=[...new Set(eqs.flatMap(pVars))].sort();if(vars.includes('π'))throw E('π is not supported in systems yet.');
 for(const p of eqs)for(const k of p.keys())if(kdeg(k)>1)throw E('Only straight-line (linear) equations are supported here: no x², xy or similar.');
 if(!vars.length)throw E('Add some letters, like x and y.');
 const rows=eqs.map(p=>[...vars.map(v=>p.get(v+'1')||Q0),(p.get('')||Q0).neg()]),m=rows.length,n=vars.length,steps=[];const orig=rows.map(r=>r.slice());
 const rs=r=>{const p=new Map();vars.forEach((v,j)=>{if(!r[j].z())p.set(v+'1',r[j])});return(p.size?pStr(p):'0')+' = '+dq(r[n])};
 steps.push('Write the equations:');rows.forEach((r,i)=>steps.push(`Equation (${i+1}):  ⟦${rs(r)}⟧`));steps.push('Now remove one letter at a time (elimination).');
 let pr=0;const piv=[];
 for(let c=0;c<n&&pr<m;c++){let k=pr;while(k<m&&rows[k][c].z())k++;if(k===m)continue;
  if(k!==pr){[rows[k],rows[pr]]=[rows[pr],rows[k]];steps.push(`Swap R${pr+1} and R${k+1}.`)}
  const pv=rows[pr][c];if(!pv.isOne()){rows[pr]=rows[pr].map(x=>x.div(pv));steps.push(`Divide equation (${pr+1}) by ${dq(pv)}:  ⟦${rs(rows[pr])}⟧`)}
  for(let i=0;i<m;i++)if(i!==pr&&!rows[i][c].z()){const f=rows[i][c];rows[i]=rows[i].map((x,j)=>x.sub(f.mul(rows[pr][j])));steps.push(`Equation (${i+1}) − (${dq(f)}) × equation (${pr+1}):  ⟦${rs(rows[i])}⟧`)}
  piv.push(c);pr++}
 const out={vars,steps,sol:{},type:'',main:'',approx:'',eqs};
 for(let i=pr;i<m;i++)if(!rows[i][n].z()){out.type='none';out.main='No solution: the equations contradict each other.';return out}
 const free=vars.filter((_,j)=>!piv.includes(j));
 if(free.length){out.type='many';out.main=piv.map((c,i)=>{const p=new Map();if(!rows[i][n].z())p.set('',rows[i][n]);free.forEach(f=>{const a=rows[i][vars.indexOf(f)];if(!a.z())p.set(f+'1',a.neg())});return`${vars[c]} = ${pStr(p)}`}).join(',  ');out.note=`${free.join(', ')} can be any number`;return out}
 out.type='one';piv.forEach((c,i)=>out.sol[vars[c]]=rows[i][n]);
 if(m===2&&n===2){const[[a1,b1,c1],[a2,b2,c2]]=orig;
  if([a1,b1,c1,a2,b2,c2].every(x=>x.isInt())&&!a1.z()&&!a2.z()){
   const X=vars[0],Y=vars[1],g=new Q(gcdB(a1.n,a2.n)),m1=a2.abs().div(g),m2=a1.abs().div(g),sc=(r,k)=>r.map(x=>x.mul(k)),e3=sc(orig[0],m1),e4=sc(orig[1],m2),same=(a1.n>0n)===(a2.n>0n),e5=e3.map((x,j)=>same?x.sub(e4[j]):x.add(e4[j]));
   const yv=e5[2].div(e5[1]),xv=c1.sub(b1.mul(yv)).div(a1),l3=m1.isOne()?1:3,l4=m2.isOne()?2:4,eq=(r,t)=>`⟦${rs(r)}        …(${t})⟧`,co=q=>q.isOne()?'':q.n===-1n&&q.isInt()?'−':dq(q),L=[];
   L.push('Step 1: Write the equations.',eq(orig[0],1),eq(orig[1],2),`Step 2: Eliminate ${X}.`);
   if(!m1.isOne())L.push(`Multiply equation (1) by ${m1}:`,eq(e3,3));if(!m2.isOne())L.push(`Multiply equation (2) by ${m2}:`,eq(e4,4));
   L.push(same?`Subtract equation (${l4}) from equation (${l3}):`:`Add equation (${l3}) and equation (${l4}):`,`⟦${rs(e5)}⟧`);
   if(!e5[1].isOne())L.push(`Divide both sides by ${dq(e5[1])}:`);L.push(`⟦${Y} = ${dq(yv)}⟧`);
   L.push(`Step 3: Find ${X}. Substitute ⟦${Y} = ${dq(yv)}⟧ into equation (1):`,`⟦${co(a1)}${X}${b1.z()?'':(b1.n<0n?' − ':' + ')+(b1.abs().isOne()?'':b1.abs())+'('+dq(yv)+')'} = ${dq(c1)}⟧`);
   if(!b1.z())L.push(`⟦${co(a1)}${X} = ${dq(c1.sub(b1.mul(yv)))}⟧`);if(!a1.isOne())L.push(`⟦${X} = ${dq(xv)}⟧`);
   L.push('Final answer:',`⟦${X} = ${dq(xv)},  ${Y} = ${dq(yv)}⟧`);out.steps=L}}out.main=vars.map(v=>`${v} = ${dq(out.sol[v])}`).join(',  ');
 const ap=vars.filter(v=>!out.sol[v].isInt()).map(v=>`${v} ≈ ${rnd(out.sol[v].val())}`);out.approx=ap.join(',  ');out.rows=eqs;return out}
// ---- evaluate ----
function evalR(r,m){const a=pEval(r.n,m),b=pEval(r.d,m);if(a===null||b===null)return null;if(b.z())return'undefined';return a.div(b)}
return{sqrtSimp,gcdB,lcmB,Q,qIn,dq,rnd,parseR,parseEq,rNorm,rStr,pStr,solveFor,solveSys,factorR,factorP,quadNum,rVars,evalR,pEval,pVars,pDeg,pCoef,uniCoefs,tidy,pAdd,pMul,pScale,R,pnum,isOne,pIsConst,pConst,Q0,Q1,QM,mono}})();
if(typeof module!=='undefined')module.exports=M;

const TX=(()=>{
const LOGO=new Image();LOGO.src='phademy-logo.png';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const friendly=e=>e&&e.constructor===Error?e.message:"I couldn't work that out. Check your brackets and symbols, for example 5x + 3y = 6 or (x+1)(x−2).";
const KP=['x','y','z','^','(',')','+','−','×','÷','=','π','⌫'];
const kp=()=>'<div class="kp" role="group" aria-label="Math keys">'+KP.map(k=>'<button type="button" data-k="'+k+'">'+k+'</button>').join('')+'</div>';
const exs=a=>'<div class="exs"><span>Try:</span>'+a.map(e=>'<button type="button" class="chip" data-ex="'+e+'">'+e.replace(/;/g,'  ;  ')+'</button>').join('')+'</div>';
const textInit=()=>{const f=$('#tool-form');
 f.addEventListener('pointerdown',e=>{if(e.target.closest('.kp button,.exs button'))e.preventDefault()});
 f.addEventListener('click',e=>{const b=e.target.closest('.kp [data-k],.exs [data-ex]');if(!b)return;const q=$('#q');
  if(b.dataset.ex!==undefined)q.value=b.dataset.ex.replace(/;/g,'\n');
  else{const k=b.dataset.k,s=q.selectionStart??q.value.length,t=q.selectionEnd??s;if(k==='⌫'){if(s!==t)q.setRangeText('',s,t,'end');else if(s>0)q.setRangeText('',s-1,s,'end')}else q.setRangeText(k,s,t,'end')}
  q.dispatchEvent(new Event('input',{bubbles:true}));q.focus()})};
let WK=false;
const ea=x=>esc(x).replace(/"/g,'&quot;');
const matchParen=(t,i)=>{let d=0;for(let k=i;k<t.length;k++){if(t[k]==='(')d++;else if(t[k]===')'){d--;if(!d)return k}}return -1};
const matchBack=(t,j)=>{let d=0;for(let k=j;k>=0;k--){if(t[k]===')')d++;else if(t[k]==='('){d--;if(!d)return k}}return -1};
const stripP=t=>t[0]==='('&&matchParen(t,0)===t.length-1?t.slice(1,-1):t;
function leaf(t){let o='',i=0;while(i<t.length){const c=t[i];
 if(c==='√'){let inner;if(t[i+1]==='('){const e=matchParen(t,i+1);inner=t.slice(i+2,e<0?t.length:e);i=(e<0?t.length:e)+1}else{const m=t.slice(i+1).match(/^[0-9A-Za-zπ²³⁴⁵⁶⁷⁸⁹]+/);inner=m?m[0]:'';i+=1+inner.length}
  o+='<span class="rad"><span class="rs">√</span><span class="ov">'+mh(inner)+'</span></span>';continue}
 const f=t.slice(i).match(/^(\d+)\/(\d+)/);if(f){o+='<span class="fr"><span class="n">'+f[1]+'</span><span class="d">'+f[2]+'</span></span>';i+=f[0].length;continue}
 const w=t.slice(i).match(/^[A-Za-z]+/);if(w){o+='<i>'+w[0]+'</i>';i+=w[0].length;continue}
 o+=c==='<'?'&lt;':c==='>'?'&gt;':c==='&'?'&amp;':c;i++}return o}
function mh(t){const i=t.indexOf(' / ');if(i<0)return leaf(t);const L=t.slice(0,i),Rt=t.slice(i+3);let ln,rn;
 if(L.endsWith(')')){const j=matchBack(L,L.length-1);ln=j>=0?L.slice(j):L}else{const m=L.match(/[^\s(]+$/);ln=m?m[0]:L}
 if(Rt[0]==='('){const k=matchParen(Rt,0);rn=k>=0?Rt.slice(0,k+1):Rt}else{const m=Rt.match(/^[^\s),]+/);rn=m?m[0]:Rt}
 return mh(L.slice(0,L.length-ln.length))+'<span class="fr"><span class="n">'+mh(stripP(ln))+'</span><span class="d">'+mh(stripP(rn))+'</span></span>'+mh(Rt.slice(rn.length))}
const mb=t=>{t=String(t);return'<span class="math" data-p="'+ea(t)+'">'+t.split(' or ').map(p=>p.split(',  ').map(q=>'<span class="mp">'+mh(q)+'</span>').join(',<span class="gap"></span>')).join('<span class="orw">or</span>')+'</span>'};
const ans=S=>{const pl=S.kind==='none'||S.kind==='all'||S.type==='none';return'<span class="ans'+(pl?' plain':'')+'">'+(pl?esc(S.main):mb(S.main))+'</span>'+(S.note?sub(S.note):'')};
const plainText=el=>{const c=el.cloneNode(true);c.querySelectorAll('.math[data-p]').forEach(m=>m.replaceWith(document.createTextNode(m.dataset.p)));c.querySelectorAll('.sub').forEach(x=>x.prepend('\n'));return c.textContent};
const stepHTML=x=>String(x).split(/⟦(.*?)⟧/).map((p,i)=>i%2?mb(p):esc(p)).join('');
const stepsHTML=(st,ck)=>'<button type="button" class="wbtn" id="wbtn">'+(WK?'Hide workings ▴':'Show workings ▾')+'</button><div id="wk" class="steps"'+(WK?'':' hidden')+'><ol>'+st.map(x=>'<li data-p="'+ea(String(x).replace(/[⟦⟧]/g,''))+'">'+stepHTML(x)+'</li>').join('')+'</ol>'+(ck||[]).map(c=>'<p class="ok">'+esc(c)+'</p>').join('')+'</div>';
document.addEventListener('click',e=>{const b=e.target.closest('#wbtn');if(!b)return;WK=!WK;const w=$('#wk');if(w)w.hidden=!WK;b.textContent=WK?'Hide workings ▴':'Show workings ▾'});
const sub=t=>t?'<span class="sub">'+esc(t)+'</span>':'';
const fail=m=>{setResult('—');$('#work').innerHTML='<div class="err">'+esc(m)+'</div>'};
const clear=()=>{setResult('—');$('#work').innerHTML=''};
// ---------- graph ----------
function plot(cv,curves,pts,o){o=o||{};const dpr=Math.min(window.devicePixelRatio||1,2),W=Math.max((cv.parentNode.clientWidth||320)-2,260),H=Math.round(W*.62);
 cv.hidden=false;cv.style.height=H+'px';cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
 const cs=getComputedStyle(document.documentElement),C=n=>cs.getPropertyValue(n).trim();let x0=o.x0===undefined?-6:o.x0,x1=o.x1===undefined?6:o.x1,lo=Infinity,hi=-Infinity;const N=240;
 curves.forEach(c=>{if(c.f)for(let i=0;i<=N;i++){const y=c.f(x0+(x1-x0)*i/N);if(isFinite(y)&&Math.abs(y)<1e7){lo=Math.min(lo,y);hi=Math.max(hi,y)}}});
 pts.forEach(p=>{lo=Math.min(lo,p.y);hi=Math.max(hi,p.y)});if(!isFinite(lo)){lo=-1;hi=1}lo=Math.min(lo,0);hi=Math.max(hi,0);if(hi-lo<1e-9){lo-=1;hi+=1}const pad=(hi-lo)*.12;lo-=pad;hi+=pad;
 const L=38,Rr=10,T=10,B=22,px=x=>L+(x-x0)/(x1-x0)*(W-L-Rr),py=y=>T+(hi-y)/(hi-lo)*(H-T-B);
 const step=(a,b)=>{const raw=(b-a)/5,p=Math.pow(10,Math.floor(Math.log10(raw))),m=raw/p;return(m<1.5?1:m<3.5?2:m<7.5?5:10)*p};
 const sx=step(x0,x1),sy=step(lo,hi);g.font='11px system-ui,sans-serif';g.lineWidth=1;g.strokeStyle=C('--line')||'#ddd';g.fillStyle=C('--muted')||'#888';
 for(let x=Math.ceil(x0/sx)*sx;x<=x1+1e-9;x+=sx){g.beginPath();g.moveTo(px(x),T);g.lineTo(px(x),H-B);g.stroke();g.textAlign='center';g.fillText(+x.toFixed(6)+'',px(x),H-8)}
 for(let y=Math.ceil(lo/sy)*sy;y<=hi+1e-9;y+=sy){g.beginPath();g.moveTo(L,py(y));g.lineTo(W-Rr,py(y));g.stroke();g.textAlign='right';g.fillText(+y.toFixed(6)+'',L-4,py(y)+4)}
 g.strokeStyle=C('--text')||'#000';g.lineWidth=1.4;if(x0<=0&&x1>=0){g.beginPath();g.moveTo(px(0),T);g.lineTo(px(0),H-B);g.stroke()}if(lo<=0&&hi>=0){g.beginPath();g.moveTo(L,py(0));g.lineTo(W-Rr,py(0));g.stroke()}
 const cols=['#2563eb','#f59e0b','#10b981'];
 curves.forEach((c,k)=>{g.strokeStyle=cols[k%3];g.lineWidth=2.2;g.beginPath();if(c.vx!==undefined){g.moveTo(px(c.vx),T);g.lineTo(px(c.vx),H-B)}else{let on=false;for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=c.f(x);if(!isFinite(y)||y<lo-5*(hi-lo)||y>hi+5*(hi-lo)){on=false;continue}on?g.lineTo(px(x),py(y)):g.moveTo(px(x),py(y));on=true}}g.stroke()});
 pts.forEach(p=>{g.fillStyle='#ef4444';g.beginPath();g.arc(px(p.x),py(p.y),4,0,7);g.fill();if(p.t){const r=px(p.x)>W-90;g.fillStyle=C('--text')||'#000';g.textAlign=r?'right':'left';g.fillText(p.t,px(p.x)+(r?-7:7),py(p.y)+(p.below?17:-7))}})}
const domain=xs=>{xs=xs.filter(isFinite);if(!xs.length)return{x0:-6,x1:6};const a=Math.min(...xs),b=Math.max(...xs),p=Math.max(2,(b-a)*.5);return{x0:a-p,x1:b+p}};
function drawPoly(P,roots,vertex){const cv=$('#plot');if(!cv)return;const vs=M.pVars(P).filter(x=>x!=='π');
 if(vs.length===1&&M.pDeg(P,vs[0])>=1&&M.pDeg(P,vs[0])<=6){const c=M.uniCoefs(P,vs[0]).map(q=>q.val()),f=x=>c.reduceRight((a,b)=>a*x+b,0);
  const rx=roots.filter(r=>r.im===0).map(r=>r.v!==undefined?r.v:r.re),xs=rx.slice();if(vertex)xs.push(vertex.x);
  plot(cv,[{f}],rx.map(x=>({x,y:0,below:true,t:'('+M.rnd(x,3)+', 0)'})).concat(vertex?[{x:vertex.x,y:vertex.y,t:'vertex ('+M.rnd(vertex.x,3)+', '+M.rnd(vertex.y,3)+')'}]:[]),domain(xs))}
 else if(vs.length===2&&M.pDeg(P,vs[0])<=1&&M.pDeg(P,vs[1])<=1&&!P.has(vs[0]+'1|'+vs[1]+'1')){plot(cv,[lineOf(P,vs)],[],{x0:-10,x1:10})}}
const lineOf=(P,vs)=>{const a=(P.get(vs[0]+'1')||M.Q0).val(),b=(P.get(vs[1]+'1')||M.Q0).val(),c=(P.get('')||M.Q0).val();return b!==0?{f:x=>-(a*x+c)/b}:{vx:-c/a}};
// ---------- algebra / linear / change of subject ----------
function algRun(mode){const q=$('#q').value.trim(),w=$('#work'),o=$('#opts');
 if(!q){clear();o.innerHTML='';o.dataset.sig='';return}
 try{
  if(q.includes('=')){const{l,r}=M.parseEq(q),vs=M.rVars(l,r),key='S'+vs.join('');
   if(o.dataset.sig!==key){o.dataset.sig=key;o.innerHTML=vs.length?'<div class="field"><label for="v">'+(mode==='cos'?'Make this letter the subject':'Solve for')+'</label><select id="v">'+vs.map(x=>'<option'+(x===(vs.includes('x')?'x':vs[0])?' selected':'')+'>'+x+'</option>').join('')+'</select></div>':''}
   const sel=$('#v'),v=sel?sel.value:null;
   if(!v){const a=M.evalR(l,{}),b=M.evalR(r,{});setResult(a&&b&&a.cmp&&b.cmp&&a.cmp(b)===0?'True ✓':'False ✗');w.innerHTML='';return}
   const S=M.solveFor(l,r,v);setResult(ans(S)+sub(S.approx&&(S.approx==='approximate real roots'?'Approximate decimal values':v+' ≈ '+S.approx)));
   w.innerHTML=stepsHTML(S.steps,S.check)+'<canvas id="plot" hidden></canvas>';if(mode!=='cos')drawPoly(S.P,S.sols,null)}
  else{if(mode==='cos'){fail('Type a formula with an equals sign, for example v = u + at.');o.innerHTML='';o.dataset.sig='';return}
   const r=M.parseR(q),vs=M.rVars(r),key='E'+vs.join('');
   if(o.dataset.sig!==key){o.dataset.sig=key;o.innerHTML=vs.length?'<div class="field"><label>Evaluate (optional): give each letter a value</label><div class="evals">'+vs.map(x=>'<label class="ev">'+x+' = <input id="e_'+x+'" inputmode="decimal" placeholder="?"></label>').join('')+'</div></div>':''}
   const ex=M.rStr(r),fc=M.factorR(r),map={};let all=vs.length>0;vs.forEach(x=>{const e=$('#e_'+x),qv=e&&M.qIn(e.value);if(qv)map[x]=qv;else all=false});
   const val=!vs.length?M.evalR(r,{}):all?M.evalR(r,map):null,vt=val===null?'':val==='undefined'?'undefined (division by zero)':M.dq(val)+(val.isInt()?'':'  ≈ '+M.rnd(val.val()));
   setResult(val==='undefined'?esc(vt):'<span class="ans">'+mb(vs.length?ex:vt)+'</span>');let h='<div class="ln"><b>Expanded and simplified:</b> '+mb(ex)+'</div>'+(fc!==ex?'<div class="ln"><b>Factorised:</b> '+mb(fc)+'</div>':'<div class="ln muted">Nothing more to factorise.</div>');
   if(vs.length&&val!==null)h+='<div class="ln"><b>Value:</b> '+mb(vt)+'</div>';
   w.innerHTML=h+'<div class="hint" style="margin-top:8px">Add an equals sign to solve it, for example '+esc(ex)+' = 0</div><canvas id="plot" hidden></canvas>';
   if(vs.length===1&&M.isOne(M.rNorm(r).d)){try{const S=M.solveFor(r,M.R(M.pnum(M.Q0)),vs[0]);drawPoly(M.rNorm(r).n,S.sols,null)}catch(e){drawPoly(M.rNorm(r).n,[],null)}}}
 }catch(e){fail(friendly(e))}}
const algUI=(ph,ex,lbl,hint)=>'<div class="field"><label for="q">'+lbl+'</label><input id="q" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+ph+'">'+kp()+exs(ex)+'<div class="hint">'+hint+'</div></div><div id="opts"></div>';
const H1='Write powers as x^2 or x². Use brackets and fractions like 1/2. Letters next to each other multiply (5xy).';
// ---------- quadratic ----------
const fld=(id,l)=>'<div class="field"><label for="'+id+'">'+l+'</label><input id="'+id+'" type="text" inputmode="decimal" autocomplete="off" placeholder="0"></div>';
function quadRun(){const v=['a','b','c'].map(k=>$('#'+k).value.trim());if(v.every(x=>!x)){clear();$('#eqp').textContent='ax² + bx + c = 0';return}
 const q=v.map(M.qIn);if(q.some(x=>x===null)){if(v.every(Boolean)||v.some(x=>x&&!M.qIn(x)))return fail('Enter numbers like 2, −3, 0.5 or 1/2 in each box.');return clear()}
 if(q[0].z())return fail('a cannot be 0, because then it is not a quadratic. Try the Linear Equation Calculator.');
 const[a,b,c]=q,P=new Map([['x2',a],...(b.z()?[]:[['x1',b]]),...(c.z()?[]:[['',c]])]);$('#eqp').textContent=M.pStr(P)+' = 0';
 try{const S=M.solveFor(M.R(P),M.R(M.pnum(M.Q0)),'x'),two=a.mul(new M.Q(2n)),h=b.neg().div(two),k=c.sub(b.mul(b).div(new M.Q(4n).mul(a)));
  setResult(ans(S)+sub(S.approx&&'x ≈ '+S.approx));
  const sgn=(h.n>0n?'− ':'+ ')+M.dq(h.abs()),vf=(a.isOne()?'':a.n===-1n&&a.isInt()?'−':M.dq(a.isInt()?a:'('+a+')'))+'(x '+(h.z()?'':sgn)+')²'+(k.z()?'':(k.n<0n?' − ':' + ')+M.dq(k.abs()));
  const info=[['Discriminant (b² − 4ac)',M.dq(b.mul(b).sub(new M.Q(4n).mul(a).mul(c)))],['Vertex','('+M.dq(h)+', '+M.dq(k)+')'],['Axis of symmetry','x = '+M.dq(h)],['y-intercept','(0, '+M.dq(c)+')'],['Vertex form','y = '+vf],['Factorised',M.factorP(P)+' = 0']];
  $('#work').innerHTML=stepsHTML(S.steps,S.check)+'<div class="steps"><h3>More about this parabola</h3>'+info.map(i=>'<div class="ln"><b>'+i[0]+':</b> '+mb(i[1])+'</div>').join('')+'</div><canvas id="plot" hidden></canvas>';
  drawPoly(P,S.sols,{x:h.val(),y:k.val()})}catch(e){fail(friendly(e))}}
// ---------- simultaneous ----------
function sysRun(){const lines=$('#q').value.split('\n').map(s=>s.trim()).filter(Boolean);if(!lines.length)return clear();
 if(lines.length<2)return fail('Add at least two equations, one per line. Example: 2x + 3y = 12 on the first line and x − y = 1 on the second.');
 try{const S=M.solveSys(lines);setResult(ans(S)+sub(S.approx));$('#work').innerHTML=stepsHTML(S.steps,S.type==='one'?['Check: put these values back into each original equation and both sides match ✓']:[])+'<canvas id="plot" hidden></canvas>';
  if(S.vars.length===2&&S.eqs.length<=3){const cu=S.eqs.map(p=>lineOf(p,S.vars)),pt=S.type==='one'?[{x:S.sol[S.vars[0]].val(),y:S.sol[S.vars[1]].val(),t:'('+M.rnd(S.sol[S.vars[0]].val(),3)+', '+M.rnd(S.sol[S.vars[1]].val(),3)+')'}]:[];
   const d=pt.length?{x0:pt[0].x-6,x1:pt[0].x+6}:{x0:-8,x1:8};plot($('#plot'),cu,pt,d)}}catch(e){fail(friendly(e))}}
const SOLVERS={
 'algebra-solver':{ui:algUI('e.g. 5x + 3y − 6 = 0',['5x+3y-6=0','(x+2)(x-3)','x^2-5x+6=0','2x^3-3x^2-11x+6=0'],'Type an expression or an equation',H1),init:textInit,run:()=>algRun('alg')},
 'linear-equation-calculator':{ui:algUI('e.g. 3x + 5 = 20',['3x+5=20','2(x-4)=x+7','x/3+2=5','0.5x=3'],'Type your equation',H1),init:textInit,run:()=>algRun('alg')},
 'change-of-subject-calculator':{ui:algUI('e.g. v = u + at',['v=u+at','s=ut+1/2at^2','E=1/2mv^2','A=πr^2','1/f=1/u+1/v','y=mx+c'],'Type your formula',H1+' Then choose which letter should be the subject.'),init:textInit,run:()=>algRun('cos')},
 'quadratic-equation-calculator':{ui:'<div class="eqp" id="eqp">ax² + bx + c = 0</div><div class="three">'+fld('a','a (x² number)')+fld('b','b (x number)')+fld('c','c (number)')+'</div><div class="hint">Type numbers, decimals or fractions like 1/2. Leave a box empty for 0 only if it is b or c.</div>',run:quadRun},
 'simultaneous-equations-calculator':{ui:'<div class="field"><label for="q">Type your equations, one per line</label><textarea id="q" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="2x + 3y = 12\nx − y = 1"></textarea>'+kp()+exs(['2x+3y=12;x-y=1','x+y+z=6;2x-y+z=3;x+2y-z=2','x+y=2;2x+2y=4'])+'<div class="hint">Works with 2, 3 or more letters. Equations must be straight-line (linear).</div></div>',init:textInit,run:sysRun}};
// ---------- sharing as image / PDF ----------
const IC={copy:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',share:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>'};
const RICONS='<div class="ricons"><button type="button" class="ib" id="copy" aria-label="Copy result" title="Copy result">'+IC.copy+'</button><button type="button" class="ib" id="share" aria-label="Share result" title="Share result">'+IC.share+'</button><div class="pop" id="pop" hidden><button type="button" data-a="img">🖼️  Share as image</button><button type="button" data-a="pdf">📄  Share as PDF</button><button type="button" data-a="link">🔗  Copy link</button><button type="button" data-a="txt">📝  Copy text</button></div></div>';
function toast(m){if(!m)return;let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.className='on';clearTimeout(t._h);t._h=setTimeout(()=>t.className='',2200)}
function snap(t,form){const inputs=[];form.querySelectorAll('.field').forEach(f=>{const l=f.querySelector('label'),e=f.querySelector('input:not([id^=e_]),select,textarea');if(l&&e&&e.value&&!f.querySelector('.evals'))inputs.push([l.textContent.trim(),e.tagName==='SELECT'?e.selectedOptions[0].textContent:e.value.trim().replace(/\n/g,'  ;  ')])});
 form.querySelectorAll('#rows .row').forEach(r=>{const v=[...r.querySelectorAll('input,select')].map(e=>e.value).filter(Boolean);if(v.length>=2)inputs.push(['Row',v.join(' · ')])});
 return{title:t.name,inputs,res:plainText($('#result strong')).split('\n').map(x=>x.trim()).filter(Boolean),steps:[...document.querySelectorAll('#work .steps li,#work .ln')].map(e=>e.dataset.p!==undefined?e.dataset.p:plainText(e).trim())}}
function drawImg(s,cb){const W=1080,P=64,HD=130,c=document.createElement('canvas'),g=c.getContext('2d'),FF='-apple-system,"Segoe UI",Roboto,Arial,sans-serif',dt=new Date().toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
 const wr=(txt,px,wt,max)=>{g.font=wt+' '+px+'px '+FF;const out=[];String(txt).split('\n').forEach(par=>{let l='';par.split(' ').forEach(w=>{const t=l?l+' '+w:w;if(g.measureText(t).width>max&&l){out.push(l);l=w}else l=t});out.push(l)});return out};
 const it=[],tx=(t,px,wt,col,gap,max)=>it.push({k:'t',ls:wr(t,px,wt,max||W-2*P),px,wt,col,gap:gap||0});
 tx(s.title,50,'800','#0b1b3a',16);s.inputs.slice(0,8).forEach(i=>tx(i[0]+': '+i[1],30,'500','#4b5b7a',4));it.push({k:'sp',h:18},{k:'b0'});
 s.res.forEach((l,i)=>tx(l,i?30:i===0&&l.length>28?44:62,i?'500':'800',i?'#4b5b7a':'#0b1b3a',10,W-2*P-56));it.push({k:'b1'});
 if(s.steps.length){it.push({k:'sp',h:26});tx('Working',34,'800','#0b1b3a',8);s.steps.slice(0,18).forEach(l=>tx(l,27,'500','#33415c',6))}
 let box=null;const run=d=>{let y=HD+46,bt=0,inb=false;for(const e of it){if(e.k==='sp')y+=e.h;else if(e.k==='b0'){bt=y;y+=28;inb=true}else if(e.k==='b1'){y+=14;box={y:bt,h:y-bt};inb=false}
   else{for(const l of e.ls){y+=e.px*1.3;if(d){g.font=e.wt+' '+e.px+'px '+FF;g.fillStyle=e.col;g.textAlign='left';g.fillText(l,P+(inb?28:0),y)}}y+=e.gap}}return y};
 const end=run(false);c.width=W;c.height=end+120;g.fillStyle='#ffffff';g.fillRect(0,0,W,c.height);
 g.fillStyle='#eaf1ff';(g.roundRect||g.rect).call(g.beginPath()||g,P-4,box.y,W-2*P+8,box.h,26);g.fill();
 g.fillStyle='#0b1b3a';g.fillRect(0,0,W,HD);g.font='800 56px '+FF;g.textAlign='left';let x=P;if(LOGO.complete&&LOGO.naturalWidth){g.fillStyle='#ffffff';g.beginPath();(g.roundRect||g.rect).call(g,P,23,84,84,20);g.fill();g.drawImage(LOGO,P+8,31,68,68);x=P+104}[['ph','#fff'],['a','#60a5fa'],['demy','#fff']].forEach(([t,col])=>{g.fillStyle=col;g.fillText(t,x,84);x+=g.measureText(t).width});
 g.font='500 26px '+FF;g.fillStyle='#9db6e4';g.textAlign='right';g.fillText(dt,W-P,82);run(true);
 g.fillStyle='#8a97b5';g.font='500 24px '+FF;g.textAlign='left';g.fillText('Calculated on Phademy  ·  free calculators for everyone',P,c.height-50);c.toBlob(cb,'image/png')}
function pdfBlob(s){const cl=t=>String(t).replace(/₦/g,'NGN ').replace(/₹/g,'INR ').replace(/√/g,'sqrt').replace(/π/g,'pi').replace(/−/g,'-').replace(/≈/g,'~').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/→/g,'->').replace(/←/g,'<-').replace(/[⁰⁴⁵⁶⁷⁸⁹]/g,m=>'^'+'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(m)).replace(/[±]/g,'+/-').replace(/[✓]/g,'(ok)').replace(/[^\x20-\x7E\u00A0-\u00FF]/g,'?').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
 const L=[];const add=(t,sz,b,col)=>{const mx=Math.floor(495/(sz*(b?.56:.5)));String(t).split('\n').forEach(par=>{let l='';par.split(' ').forEach(w=>{const n=l?l+' '+w:w;if(n.length>mx&&l){L.push({t:l,sz,b,col});l=w}else l=n});L.push({t:l,sz,b,col})})};
 add(s.title,20,1,'0.04 0.11 0.23');s.inputs.slice(0,10).forEach(i=>add(i[0]+': '+i[1],11,0,'0.3 0.36 0.48'));L.push({t:'',sz:8});s.res.forEach((l,i)=>add(l,i?11:16,i?0:1,i?'0.3 0.36 0.48':'0.15 0.39 0.92'));
 if(s.steps.length){L.push({t:'',sz:10});add('Working',13,1,'0.04 0.11 0.23');s.steps.slice(0,40).forEach(l=>add(l,10.5,0,'0.2 0.25 0.35'))}
 const pages=[];let cur=[],y=770;L.forEach(l=>{if(y<70){pages.push(cur);cur=[];y=790}cur.push([l,y]);y-=l.sz*1.5});pages.push(cur);
 const objs=[];const o=(n,s)=>objs[n-1]=s;o(1,'<< /Type /Catalog /Pages 2 0 R >>');const kids=pages.map((_,i)=>(5+i*2)+' 0 R').join(' ');o(2,'<< /Type /Pages /Kids ['+kids+'] /Count '+pages.length+' >>');
 o(3,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');o(4,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
 pages.forEach((pg,i)=>{let st='0.04 0.11 0.23 rg 0 812 595 30 re f BT /F2 14 Tf 1 1 1 rg 50 821 Td (phademy) Tj ET\n';pg.forEach(([l,yy])=>{if(l.t)st+='BT /F'+(l.b?2:1)+' '+l.sz+' Tf '+l.col+' rg 50 '+yy.toFixed(1)+' Td ('+cl(l.t)+') Tj ET\n'});
  st+='BT /F1 8 Tf 0.5 0.55 0.65 rg 50 28 Td (Calculated on Phademy - page '+(i+1)+' of '+pages.length+') Tj ET';o(6+i*2,'<< /Length '+st.length+' >>\nstream\n'+st+'\nendstream');o(5+i*2,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+(6+i*2)+' 0 R >>')});
 let out='%PDF-1.4\n',off=[];objs.forEach((s,i)=>{off.push(out.length);out+=(i+1)+' 0 obj\n'+s+'\nendobj\n'});const xr=out.length;out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n'+off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF';
 const u=new Uint8Array(out.length);for(let i=0;i<out.length;i++)u[i]=out.charCodeAt(i)&255;return new Blob([u],{type:'application/pdf'})}
async function shareFile(blob,name,title){const f=new File([blob],name,{type:blob.type});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title});return'shared'}catch(e){if(e&&e.name==='AbortError')return'cancel'}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return'saved'}
function exportUI(slug,form,t,_txt,flash,copy){const pop=$('#pop'),txt=()=>plainText($('#result strong')).split('\n').map(x=>x.trim()).filter(Boolean).join(' · ')||'—';
 const link=()=>{const p=new URLSearchParams();form.querySelectorAll('input[id],select[id],textarea[id]').forEach(e=>{if(e.value&&e.id!=='msearch'&&!e.id.startsWith('e_'))p.set(e.id,e.value)});if(typeof BMI!=='undefined'&&BMI.u==='us'&&slug==='bmi-calculator')p.set('u','us');return location.href.split('?')[0].split('#')[0]+(p.toString()?'?'+p:'')};
 const ctext=()=>t.name+': '+txt();const ok=()=>txt()!=='—';
 $('#copy').onclick=()=>{if(!ok())return toast('Enter your values first');copy(ctext()).then(()=>toast('Result copied ✓')).catch(()=>toast('Could not copy'));track('copy',{tool:slug})};
 const rp=$('#report');if(rp)rp.onclick=()=>{const s=snap(t,form),b=['Tool: '+t.name,'Page: '+location.href.split('#')[0],'','What I entered:',...s.inputs.map(i=>' - '+i[0]+': '+i[1]),'','Result shown: '+(s.res.join(' ')||'(none)'),'','What looks wrong (please describe):',''].join('\n'),u='mailto:'+CONTACT+'?subject='+encodeURIComponent('Mistake in '+t.name)+'&body='+encodeURIComponent(b);document.documentElement.dataset.mailto=u;location.href=u};
 $('#share').onclick=e=>{e.stopPropagation();pop.hidden=!pop.hidden};document.addEventListener('click',e=>{if(!pop.contains(e.target))pop.hidden=true});
 pop.onclick=async e=>{const b=e.target.closest('button');if(!b)return;pop.hidden=true;const a=b.dataset.a;track('share',{tool:slug,how:a});
  if(!ok()&&a!=='link')return toast('Enter your values first');const s=snap(t,form),nm=slug+'-result';
  const done=r=>toast(r==='saved'?'Saved to your device ✓':r==='shared'?'':'');
  if(a==='img')drawImg(s,blob=>shareFile(blob,nm+'.png',t.name).then(done));
  else if(a==='pdf')shareFile(pdfBlob(s),nm+'.pdf',t.name).then(done);
  else if(a==='link'){const u=link();try{if(navigator.share){await navigator.share({title:t.name+' | Phademy',text:ok()?ctext():t.name,url:u});return}}catch(x){if(x&&x.name==='AbortError')return}copy(u).then(()=>toast('Link copied ✓')).catch(()=>toast('Could not copy'))}
  else copy(ctext()).then(()=>toast('Text copied ✓')).catch(()=>toast('Could not copy'))}}
return{SOLVERS,exportUI,RICONS,H:{esc,mb,mh,sub,fail,clear,stepsHTML,plot,domain,friendly,textInit,drawPoly,lineOf,exs,ea,kp}}})();
const SOLVERS=TX.SOLVERS,exportUI=TX.exportUI,RICONS=TX.RICONS;

(()=>{
const{esc,mb,mh,sub,fail,clear,stepsHTML,plot,domain,friendly,textInit,drawPoly,lineOf,exs,ea}=TX.H;
const dq=M.dq,Q=M.Q,Q0=M.Q0,Q1=M.Q1,BI=BigInt;
const F=(x,d=4)=>{if(!isFinite(x))return String(x);return(+x.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d}).replace('-','−')};
const w=q=>q.n<0n?'('+dq(q)+')':dq(q);
const sci=b=>{const s=b.toString(),neg=s[0]==='-',d=neg?s.slice(1):s;if(d.length<=40)return(neg?'−':'')+d.replace(/\B(?=(\d{3})+(?!\d))/g,',');return(neg?'−':'')+d[0]+'.'+d.slice(1,6)+' × 10^'+(d.length-1)+'  ('+d.length+' digits)'};
function render(r){const main=r.html?'<span class="ans">'+r.html+'</span>':r.text!==undefined?'<span class="ans">'+esc(r.text)+'</span>':'<span class="ans">'+mb(r.main)+'</span>';
 setResult(main+(r.note?sub(r.note):'')+(r.approx?sub(r.approx):''));
 const info=r.info&&r.info.length?'<div class="steps"><h3>'+(r.infoTitle||'More results')+'</h3>'+r.info.map(i=>'<div class="ln"><b>'+esc(i[0])+':</b> '+(i[2]==='m'?mb(i[1]):i[2]==='h'?i[1]:esc(i[1]))+'</div>').join('')+'</div>':'';
 $('#work').innerHTML=(r.steps&&r.steps.length?stepsHTML(r.steps,r.check):'')+info+(r.plot?'<canvas id="plot" hidden></canvas>':'');if(r.plot)r.plot($('#plot'))}
function mkTool(slug,S){const hh=S.heads||[];
 const fi=([id,l,ph,k,op])=>'<div class="field"><label for="'+id+'">'+l+'</label>'+((k==='sel'||k==='selh')?'<select id="'+id+'"'+(k==='selh'?' data-h="1"':'')+'>'+op.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select>':k==='area'?'<textarea id="'+id+'" rows="4" spellcheck="false" placeholder="'+(ph||'')+'"></textarea>':(k==='text'||k==='topt')?'<input id="'+id+'" type="text" autocomplete="off" placeholder="'+(ph||'')+'">':'<input id="'+id+'" type="text" inputmode="decimal" autocomplete="off" placeholder="'+(ph||'')+'">')+'</div>';
 const dyn=h=>'<div class="'+((c=>c===3?'three':c===2?'two':'fields')(typeof S.cols==='function'?S.cols(h):S.cols))+'" id="dyn">'+S.fields(h).map(fi).join('')+'</div>';
 const heads=hh.map(x=>'<div class="field"><label for="'+x.id+'">'+x.label+'</label><select id="'+x.id+'">'+x.opts.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select></div>').join('');
 const H=()=>Object.fromEntries([...hh.map(x=>[x.id,$('#'+x.id).value]),...[...document.querySelectorAll('#dyn select[data-h]')].map(e=>[e.id,e.value])]),raw=id=>{const e=$('#'+id);return e?e.value.trim():''};
 const f={raw,q:id=>M.qIn(raw(id)),n:id=>{const q=M.qIn(raw(id));return q?q.val():null},has:id=>raw(id)!==''};
 SOLVERS[slug]={ui:heads+dyn(Object.fromEntries(hh.map(x=>[x.id,x.opts[0][0]])))+(S.hint?'<div class="hint">'+S.hint+'</div>':''),
  init(form){form.addEventListener('change',e=>{if(!hh.some(x=>x.id===e.target.id)&&!(e.target.dataset&&e.target.dataset.h))return;const old={};form.querySelectorAll('#dyn input,#dyn textarea,#dyn select').forEach(i=>old[i.id]=i.value);const fromHead=hh.some(x=>x.id===e.target.id),h0=H();if(fromHead)delete h0.find;$('#dyn').outerHTML=dyn(h0);form.querySelectorAll('#dyn input,#dyn textarea,#dyn select').forEach(i=>{if(old[i.id]===undefined)return;if(i.tagName==='SELECT'){if(i.dataset.h&&fromHead)return;if([...i.options].some(o=>o.value===old[i.id]))i.value=old[i.id]}else i.value=old[i.id]})})},
  run(){const h=H(),fs=S.fields(h),kind={};fs.forEach(x=>kind[x[0]]=x[3]||'num');const need=fs.filter(x=>x[3]!=='opt'&&x[3]!=='topt').map(x=>x[0]);
   if(need.some(id=>!f.has(id)))return clear();if(need.some(id=>kind[id]==='num'&&!f.q(id)))return fail('Please enter numbers like 5, −2.5 or 1/2 in every box.');
   let r;try{r=S.run(h,f)}catch(e){return fail(friendly(e))}if(r===null)return clear();if(typeof r==='string')return fail(r);render(r)}}}
const UL={mm:.001,cm:.01,m:1,km:1000,in:.0254,ft:.3048,yd:.9144,mi:1609.344},uo=Object.keys(UL).map(u=>[u,u]);
const st3=(form,sub,res,u)=>['Formula: ⟦'+form+'⟧','Substitute the values: ⟦'+sub+'⟧','Calculate: '+res+(u?' '+u:'')];
// ================= AREA =================
const AREA={
 square:{n:'Square',f:[['a','Side (a)']],run:(v,u)=>({A:v.a*v.a,steps:st3('A = a²','A = '+F(v.a)+'²','⟦A = '+F(v.a*v.a)+'⟧',u+'²'),extra:[['Perimeter',F(4*v.a)+' '+u],['Diagonal',F(v.a*Math.SQRT2)+' '+u]]})},
 rectangle:{n:'Rectangle',f:[['l','Length (l)'],['w','Width (w)']],run:(v,u)=>({A:v.l*v.w,steps:st3('A = l × w','A = '+F(v.l)+' × '+F(v.w),'⟦A = '+F(v.l*v.w)+'⟧',u+'²'),extra:[['Perimeter',F(2*(v.l+v.w))+' '+u],['Diagonal',F(Math.hypot(v.l,v.w))+' '+u]]})},
 triangle:{n:'Triangle (base and height)',f:[['b','Base (b)'],['h','Height (h)']],run:(v,u)=>({A:v.b*v.h/2,steps:st3('A = 1/2 × b × h','A = 1/2 × '+F(v.b)+' × '+F(v.h),'⟦A = '+F(v.b*v.h/2)+'⟧',u+'²')})},
 heron:{n:'Triangle (3 sides)',f:[['a','Side a'],['b','Side b'],['c','Side c']],run:(v,u)=>{const{a,b,c}=v;if(a+b>=c+1e-12&&a+c>=b+1e-12&&b+c>=a+1e-12){}else return 'These three sides cannot make a triangle: the two shorter sides must add up to more than the longest side.';
  if(a+b<=c||a+c<=b||b+c<=a)return 'These three sides cannot make a triangle: the two shorter sides must add up to more than the longest side.';const s=(a+b+c)/2,A=Math.sqrt(s*(s-a)*(s-b)*(s-c));
  return{A,steps:['Semi-perimeter: ⟦s = (a + b + c) / 2⟧ = ⟦('+F(a)+' + '+F(b)+' + '+F(c)+') / 2 = '+F(s)+'⟧','Heron\'s formula: ⟦A = √(s(s − a)(s − b)(s − c))⟧','Substitute: ⟦A = √('+F(s)+' × '+F(s-a)+' × '+F(s-b)+' × '+F(s-c)+')⟧','Calculate: ⟦A = '+F(A)+'⟧ '+u+'²'],extra:[['Perimeter',F(a+b+c)+' '+u]]}}},
 circle:{n:'Circle',f:[['r','Radius (r)']],run:(v,u)=>({A:Math.PI*v.r*v.r,steps:st3('A = π × r²','A = π × '+F(v.r)+'²','⟦A = '+F(Math.PI*v.r*v.r)+'⟧',u+'²'),extra:[['Circumference',F(2*Math.PI*v.r)+' '+u],['Diameter',F(2*v.r)+' '+u]]})},
 parallelogram:{n:'Parallelogram',f:[['b','Base (b)'],['h','Height (h)']],run:(v,u)=>({A:v.b*v.h,steps:st3('A = b × h','A = '+F(v.b)+' × '+F(v.h),'⟦A = '+F(v.b*v.h)+'⟧',u+'²')})},
 trapezium:{n:'Trapezium (trapezoid)',f:[['a','Parallel side a'],['b','Parallel side b'],['h','Height (h)']],run:(v,u)=>({A:(v.a+v.b)*v.h/2,steps:st3('A = 1/2 × (a + b) × h','A = 1/2 × ('+F(v.a)+' + '+F(v.b)+') × '+F(v.h),'⟦A = '+F((v.a+v.b)*v.h/2)+'⟧',u+'²')})},
 rhombus:{n:'Rhombus / kite',f:[['p','Diagonal 1 (d₁)'],['q','Diagonal 2 (d₂)']],run:(v,u)=>({A:v.p*v.q/2,steps:st3('A = 1/2 × d₁ × d₂','A = 1/2 × '+F(v.p)+' × '+F(v.q),'⟦A = '+F(v.p*v.q/2)+'⟧',u+'²')})},
 ellipse:{n:'Ellipse',f:[['a','Semi-axis a'],['b','Semi-axis b']],run:(v,u)=>({A:Math.PI*v.a*v.b,steps:st3('A = π × a × b','A = π × '+F(v.a)+' × '+F(v.b),'⟦A = '+F(Math.PI*v.a*v.b)+'⟧',u+'²')})},
 sector:{n:'Sector of a circle',f:[['r','Radius (r)'],['t','Angle (degrees)']],run:(v,u)=>{if(v.t>360)return 'The angle must be 360° or less.';const A=v.t/360*Math.PI*v.r*v.r;return{A,steps:st3('A = (θ / 360) × π × r²','A = ('+F(v.t)+' / 360) × π × '+F(v.r)+'²','⟦A = '+F(A)+'⟧',u+'²'),extra:[['Arc length',F(v.t/360*2*Math.PI*v.r)+' '+u]]}}},
 annulus:{n:'Ring (annulus)',f:[['R','Outer radius (R)'],['r','Inner radius (r)']],run:(v,u)=>{if(v.r>=v.R)return 'The inner radius must be smaller than the outer radius.';const A=Math.PI*(v.R*v.R-v.r*v.r);return{A,steps:st3('A = π × (R² − r²)','A = π × ('+F(v.R)+'² − '+F(v.r)+'²)','⟦A = '+F(A)+'⟧',u+'²')}}},
 polygon:{n:'Regular polygon',f:[['n','Number of sides (n)'],['s','Side length (s)']],run:(v,u)=>{if(v.n<3||v.n!==Math.floor(v.n)||v.n>100)return 'The number of sides must be a whole number from 3 to 100.';const A=v.n*v.s*v.s/(4*Math.tan(Math.PI/v.n));return{A,steps:st3('A = (n × s²) / (4 tan(π / n))','A = ('+F(v.n)+' × '+F(v.s)+'²) / (4 tan(π / '+F(v.n)+'))','⟦A = '+F(A)+'⟧',u+'²'),extra:[['Perimeter',F(v.n*v.s)+' '+u]]}}}};
mkTool('area-calculator',{cols:2,heads:[{id:'shape',label:'Shape',opts:Object.entries(AREA).map(([k,v])=>[k,v.n])},{id:'unit',label:'Units',opts:uo}],fields:h=>AREA[h.shape].f,
 run:(h,f)=>{const s=AREA[h.shape],v={};s.f.forEach(x=>v[x[0]]=f.n(x[0]));if(Object.values(v).some(x=>!(x>0)))return 'Every measurement must be a positive number.';const r=s.run(v,h.unit);if(typeof r==='string')return r;
  const m2=r.A*UL[h.unit]**2,info=[...(r.extra||[]),['In square metres',F(m2,6)+' m²'],['In square feet',F(m2/0.09290304)+' ft²']];if(m2>=4046.8564224)info.push(['In acres',F(m2/4046.8564224)+' acres']);if(m2>=10000)info.push(['In hectares',F(m2/10000)+' ha']);
  return{text:F(r.A)+' '+h.unit+'²',steps:r.steps,info,infoTitle:'More about this shape'}}});
// ================= VOLUME =================
const VOL={
 cube:{n:'Cube',f:[['a','Side (a)']],run:(v,u)=>{const V=v.a**3;return{V,steps:st3('V = a³','V = '+F(v.a)+'³','⟦V = '+F(V)+'⟧',u+'³'),extra:[['Surface area',F(6*v.a*v.a)+' '+u+'²']]}}},
 cuboid:{n:'Cuboid (box)',f:[['l','Length (l)'],['w','Width (w)'],['h','Height (h)']],run:(v,u)=>{const V=v.l*v.w*v.h;return{V,steps:st3('V = l × w × h','V = '+F(v.l)+' × '+F(v.w)+' × '+F(v.h),'⟦V = '+F(V)+'⟧',u+'³'),extra:[['Surface area',F(2*(v.l*v.w+v.l*v.h+v.w*v.h))+' '+u+'²']]}}},
 cylinder:{n:'Cylinder',f:[['r','Radius (r)'],['h','Height (h)']],run:(v,u)=>{const V=Math.PI*v.r*v.r*v.h;return{V,steps:st3('V = π × r² × h','V = π × '+F(v.r)+'² × '+F(v.h),'⟦V = '+F(V)+'⟧',u+'³'),extra:[['Curved surface area',F(2*Math.PI*v.r*v.h)+' '+u+'²'],['Total surface area',F(2*Math.PI*v.r*(v.r+v.h))+' '+u+'²']]}}},
 cone:{n:'Cone',f:[['r','Radius (r)'],['h','Height (h)']],run:(v,u)=>{const V=Math.PI*v.r*v.r*v.h/3,l=Math.hypot(v.r,v.h);return{V,steps:st3('V = 1/3 × π × r² × h','V = 1/3 × π × '+F(v.r)+'² × '+F(v.h),'⟦V = '+F(V)+'⟧',u+'³'),extra:[['Slant height',F(l)+' '+u],['Total surface area',F(Math.PI*v.r*(v.r+l))+' '+u+'²']]}}},
 sphere:{n:'Sphere',f:[['r','Radius (r)']],run:(v,u)=>{const V=4/3*Math.PI*v.r**3;return{V,steps:st3('V = 4/3 × π × r³','V = 4/3 × π × '+F(v.r)+'³','⟦V = '+F(V)+'⟧',u+'³'),extra:[['Surface area',F(4*Math.PI*v.r*v.r)+' '+u+'²']]}}},
 hemisphere:{n:'Hemisphere',f:[['r','Radius (r)']],run:(v,u)=>{const V=2/3*Math.PI*v.r**3;return{V,steps:st3('V = 2/3 × π × r³','V = 2/3 × π × '+F(v.r)+'³','⟦V = '+F(V)+'⟧',u+'³'),extra:[['Total surface area',F(3*Math.PI*v.r*v.r)+' '+u+'²']]}}},
 pyramid:{n:'Pyramid (rectangular base)',f:[['l','Base length (l)'],['w','Base width (w)'],['h','Height (h)']],run:(v,u)=>{const V=v.l*v.w*v.h/3;return{V,steps:st3('V = 1/3 × l × w × h','V = 1/3 × '+F(v.l)+' × '+F(v.w)+' × '+F(v.h),'⟦V = '+F(V)+'⟧',u+'³')}}},
 prism:{n:'Triangular prism',f:[['b','Triangle base (b)'],['t','Triangle height (h)'],['L','Prism length (L)']],run:(v,u)=>{const V=v.b*v.t/2*v.L;return{V,steps:st3('V = 1/2 × b × h × L','V = 1/2 × '+F(v.b)+' × '+F(v.t)+' × '+F(v.L),'⟦V = '+F(V)+'⟧',u+'³')}}}};
mkTool('volume-calculator',{cols:2,heads:[{id:'shape',label:'Shape',opts:Object.entries(VOL).map(([k,v])=>[k,v.n])},{id:'unit',label:'Units',opts:uo}],fields:h=>VOL[h.shape].f,
 run:(h,f)=>{const s=VOL[h.shape],v={};s.f.forEach(x=>v[x[0]]=f.n(x[0]));if(Object.values(v).some(x=>!(x>0)))return 'Every measurement must be a positive number.';const r=s.run(v,h.unit),m3=r.V*UL[h.unit]**3;
  return{text:F(r.V)+' '+h.unit+'³',steps:r.steps,infoTitle:'More about this shape',info:[...(r.extra||[]),['In cubic metres',F(m3,6)+' m³'],['In litres',F(m3*1000)+' L'],['In cubic feet',F(m3/0.028316846592)+' ft³']]}}});
// ================= SLOPE =================
mkTool('slope-calculator',{cols:2,fields:()=>[['x1','x₁','e.g. 2'],['y1','y₁','e.g. 1'],['x2','x₂','e.g. 6'],['y2','y₂','e.g. 4']],hint:'Type whole numbers, decimals or fractions like 1/2 for the two points.',
 run:(h,f)=>{const[x1,y1,x2,y2]=['x1','y1','x2','y2'].map(f.q),dx=x2.sub(x1),dy=y2.sub(y1);if(dx.z()&&dy.z())return 'The two points are the same, so there is no line. Enter two different points.';
  const d2=dx.mul(dx).add(dy.mul(dy)),dist=Math.sqrt(d2.val()),mid='('+dq(x1.add(x2).div(new Q(2)))+', '+dq(y1.add(y2).div(new Q(2)))+')';
  let ds=M.rnd(dist);if(d2.isInt()){const[s,r]=M.sqrtSimp(d2.n);ds=(r===1n?String(s):(s===1n?'':s)+'√'+r)+(r===1n?'':'  ≈ '+M.rnd(dist))}
  const info=[['Distance between the points',ds,'m'],['Midpoint',mid,'m']];
  const pts=[{x:x1.val(),y:y1.val(),t:'('+M.rnd(x1.val(),2)+', '+M.rnd(y1.val(),2)+')'},{x:x2.val(),y:y2.val(),t:'('+M.rnd(x2.val(),2)+', '+M.rnd(y2.val(),2)+')'}];
  const steps=['Slope formula: ⟦m = (y₂ − y₁) / (x₂ − x₁)⟧','Substitute the points: ⟦m = ('+w(y2)+' − '+w(y1)+') / ('+w(x2)+' − '+w(x1)+')⟧'];
  if(dx.z()){steps.push('The bottom is 0 (x₂ = x₁), so the slope is undefined: this is a vertical line.');info.unshift(['Equation of the line','x = '+dq(x1),'m'],['Angle with the x-axis','90°']);
   return{text:'Slope is undefined (vertical line)',steps,info,infoTitle:'More about this line',plot:cv=>plot(cv,[{vx:x1.val()}],pts,domain([x1.val(),0,x1.val()+2]))}}
  const m=dy.div(dx),c=y1.sub(m.mul(x1)),T=M.parseR('(('+m.n+')*('+c.d+')*x+('+c.n+')*('+m.d+'))/(('+m.d+')*('+c.d+'))');
  steps.push('Subtract: ⟦m = '+dq(dy)+' / '+dq(dx)+'⟧','Simplify: ⟦m = '+dq(m)+'⟧'+(m.isInt()?'':' ≈ '+M.rnd(m.val())),'Now find the y-intercept using ⟦y = mx + c⟧ with the point '+'('+dq(x1)+', '+dq(y1)+'): ⟦c = y − mx = '+w(y1)+' − '+w(m)+'×'+w(x1)+' = '+dq(c)+'⟧');
  let A=dy,B=dx.neg(),C=dy.mul(x1).sub(dx.mul(y1));const L=M.lcmB(M.lcmB(A.d,B.d),C.d);[A,B,C]=[A,B,C].map(q=>q.mul(new Q(L)));const g=M.gcdB(M.gcdB(A.n,B.n),C.n)||1n;[A,B,C]=[A,B,C].map(q=>q.div(new Q(g)));
  if(A.n<0n||(A.z()&&B.n<0n))[A,B,C]=[A,B,C].map(q=>q.neg());
  info.unshift(['Equation of the line','y = '+M.rStr(T),'m'],['Standard form',M.rStr(M.parseR('('+A+')*x+('+B+')*y'))+' = '+dq(C),'m'],['Rise over run',dq(dy)+' / '+dq(dx),'m'],['Angle with the x-axis',F(Math.atan(m.val())*180/Math.PI)+'°'],['Gradient as a percentage',F(Math.abs(m.val())*100)+'%'],['y-intercept','(0, '+dq(c)+')','m'],['x-intercept',m.z()?'none (horizontal line)':'('+dq(x1.sub(y1.div(m)))+', 0)',m.z()?'t':'m']);
  return{main:'m = '+dq(m),approx:m.isInt()?'':'m ≈ '+M.rnd(m.val()),steps,info,infoTitle:'More about this line',plot:cv=>plot(cv,[{f:x=>m.val()*x+c.val()}],pts,domain([x1.val(),x2.val(),0]))}}});
// ================= CALORIES =================
mkTool('calorie-calculator',{heads:[{id:'sex',label:'Sex (used in the formula)',opts:[['m','Male'],['f','Female']]},{id:'un',label:'Units',opts:[['m','Metric (kg, cm)'],['us','US (lb, ft, in)']]},{id:'act',label:'Activity level',opts:[['1.2','Sedentary: little or no exercise'],['1.375','Light: exercise 1–3 days a week'],['1.55','Moderate: exercise 3–5 days a week'],['1.725','Very active: exercise 6–7 days a week'],['1.9','Extra active: hard training or a physical job']]}],
 fields:h=>h.un==='us'?[['age','Age (years)'],['wt','Weight (lb)'],['ft','Height (ft)'],['inn','Height (in)','0']]:[['age','Age (years)'],['wt','Weight (kg)'],['ht','Height (cm)']],hint:'This estimates calories using the Mifflin–St Jeor formula. It is a guide, not medical advice.',
 need:null,run:(h,f)=>{const age=f.n('age'),us=h.un==='us';let kg=f.n('wt'),cm;if(us){kg*=0.45359237;cm=((f.n('ft')||0)*12+(f.n('inn')||0))*2.54}else cm=f.n('ht');
  if(!(age>=15&&age<=100))return 'The formula is meant for ages 15 to 100. Please enter your age in years.';if(!(kg>20&&kg<400&&cm>100&&cm<260))return 'Please check your weight and height. They look outside the normal range.';
  const male=h.sex==='m',bmr=10*kg+6.25*cm-5*age+(male?5:-161),a=+h.act,tdee=bmr*a,r10=x=>Math.round(x/10)*10,floor=male?1500:1200;
  const goal=(l,d)=>{const t=tdee+d;return[l,t<floor?F(r10(floor))+' calories/day (minimum safe level; '+F(r10(t))+' would be too low)':F(r10(t))+' calories/day']};
  const mac=tdee;return{text:F(r10(tdee),0)+' calories per day to maintain your weight',note:'Your resting metabolism (BMR) is about '+F(r10(bmr),0)+' calories a day.',
   steps:['Convert to metric: weight '+F(kg,1)+' kg, height '+F(cm,1)+' cm','BMR (resting calories) = 10 × weight + 6.25 × height − 5 × age '+(male?'+ 5':'− 161'),'BMR = 10 × '+F(kg,1)+' + 6.25 × '+F(cm,1)+' − 5 × '+F(age,0)+(male?' + 5':' − 161')+' = '+F(bmr,0)+' calories','Daily calories = BMR × activity factor = '+F(bmr,0)+' × '+a+' = '+F(tdee,0)+' calories','1 kg of body weight is about 7,700 calories, so each 0.5 kg per week needs about 550 calories a day more or less.'],
   infoTitle:'Calories for your goal',info:[goal('Lose 0.25 kg (0.5 lb) a week',-275),goal('Lose 0.5 kg (1 lb) a week',-550),['Maintain your weight',F(r10(tdee))+' calories/day'],goal('Gain 0.25 kg a week',275),goal('Gain 0.5 kg a week',550),['Balanced split at maintenance','Protein '+F(mac*.25/4,0)+' g · Carbs '+F(mac*.5/4,0)+' g · Fat '+F(mac*.25/9,0)+' g']]}}});
// ================= STATISTICS =================
mkTool('statistics-calculator',{fields:()=>[['d','Your numbers','e.g. 4, 8, 15, 16, 23, 42','area']],hint:'Separate the numbers with commas, spaces or new lines. You can paste a whole column.',
 run:(h,f)=>{const xs=f.raw('d').split(/[\s,;]+/).filter(Boolean).map(M.qIn);if(!xs.length||xs.some(x=>!x))return 'Use numbers only, separated by commas, spaces or new lines.';if(xs.length>500)return 'Please use up to 500 numbers.';
  const n=xs.length,sum=xs.reduce((a,b)=>a.add(b),Q0),mean=sum.div(new Q(n)),s=[...xs].sort((a,b)=>a.cmp(b)),med=a=>{const k=a.length;return k%2?a[(k-1)/2]:a[k/2-1].add(a[k/2]).div(new Q(2))};
  const md=med(s),lo=s.slice(0,Math.floor(n/2)),hi=s.slice(Math.ceil(n/2)),q1=lo.length?med(lo):s[0],q3=hi.length?med(hi):s[n-1],cnt=new Map();xs.forEach(x=>cnt.set(dq(x),(cnt.get(dq(x))||0)+1));
  const mx=Math.max(...cnt.values()),modes=mx===1?[]:[...cnt].filter(e=>e[1]===mx).map(e=>e[0]),ss=xs.reduce((a,x)=>a.add(x.sub(mean).mul(x.sub(mean))),Q0),pv=ss.div(new Q(n)),sv=n>1?ss.div(new Q(n-1)):null;
  const qa=q=>dq(q)+(q.isInt()?'':'  ≈ '+M.rnd(q.val())),sd=q=>M.rnd(Math.sqrt(q.val()),4);
  const dev=xs.slice(0,8).map(x=>'('+dq(x)+' − '+dq(mean)+')²').join(' + ')+(n>8?' + …':'');
  return{text:'Mean = '+M.rnd(mean.val(),4)+'   Median = '+M.rnd(md.val(),4)+'   '+(modes.length?'Mode = '+modes.join(', '):'No mode'),
   steps:['Sort the data: '+s.slice(0,40).map(dq).join(', ')+(n>40?', …':''),'Mean = sum ÷ count: ⟦mean = '+dq(sum)+' ÷ '+n+' = '+dq(mean)+'⟧'+(mean.isInt()?'':' ≈ '+M.rnd(mean.val())),'Median = the middle value of the sorted list'+(n%2?' (position '+((n+1)/2)+')':' (the average of positions '+n/2+' and '+(n/2+1)+')')+': '+qa(md),'Mode = the value that appears most often: '+(modes.length?modes.join(', ')+' (appears '+mx+' times)':'none, every value appears once'),'Deviations from the mean, squared: ⟦'+dev+'⟧','Sum of squared deviations = '+qa(ss),'Population variance = sum ÷ n = '+qa(pv)+', so standard deviation = √variance = '+sd(pv),sv?'Sample variance = sum ÷ (n − 1) = '+qa(sv)+', so standard deviation = '+sd(sv):'Sample standard deviation needs at least 2 numbers.'],
   infoTitle:'All the statistics',info:[['Count (n)',String(n)],['Sum',dq(sum),'m'],['Mean',qa(mean),'m'],['Median',qa(md),'m'],['Mode',modes.length?modes.join(', '):'none'],['Smallest',dq(s[0]),'m'],['Largest',dq(s[n-1]),'m'],['Range',dq(s[n-1].sub(s[0])),'m'],['Lower quartile (Q1)',qa(q1),'m'],['Upper quartile (Q3)',qa(q3),'m'],['Interquartile range',qa(q3.sub(q1)),'m'],['Variance (population)',qa(pv),'m'],['Standard deviation (population)',sd(pv)],['Variance (sample)',sv?qa(sv):'needs 2+ numbers','m'],['Standard deviation (sample)',sv?sd(sv):'needs 2+ numbers']]}}});
// ================= PERMUTATIONS & COMBINATIONS =================
const fact=n=>{let r=1n;for(let i=2n;i<=n;i++)r*=i;return r};
mkTool('permutation-combination-calculator',{cols:2,fields:()=>[['n','Total items (n)','e.g. 10'],['r','Items chosen (r)','e.g. 3']],hint:'Whole numbers only. n can be up to 1000.',
 run:(h,f)=>{const nq=f.q('n'),rq=f.q('r');if(!nq.isInt()||!rq.isInt())return 'n and r must be whole numbers.';const n=nq.n,r=rq.n;if(n<0n||r<0n)return 'n and r cannot be negative.';if(n>1000n)return 'Please use n up to 1000.';if(r>n)return 'r cannot be bigger than n (you cannot choose more items than you have).';
  const nPr=fact(n)/fact(n-r),nCr=nPr/fact(r),prod=r<=8n?Array.from({length:Number(r)},(_,i)=>String(n-BI(i))).join(' × ')||'1':String(n)+' × '+String(n-1n)+' × … × '+String(n-r+1n);
  return{text:'Combinations C('+n+', '+r+') = '+sci(nCr)+'     Permutations P('+n+', '+r+') = '+sci(nPr),
   steps:['Permutations (order matters): ⟦P(n, r) = n! / (n − r)!⟧','⟦P('+n+', '+r+') = '+prod+'⟧ = '+sci(nPr),'Combinations (order does not matter): ⟦C(n, r) = P(n, r) ÷ r!⟧','⟦C('+n+', '+r+') = '+sci(nPr)+' ÷ '+sci(fact(r))+'⟧ = '+sci(nCr)],
   infoTitle:'Related counts',info:[['n factorial (n!)',sci(fact(n))],['r factorial (r!)',sci(fact(r))],['Arrangements with repetition (nʳ)',sci(n**r)],['Combinations with repetition',sci(fact(n+r-1n)/(fact(r)*fact(n-1n)))]]}}});
// ================= SEQUENCES =================
mkTool('sequence-calculator',{cols:2,heads:[{id:'ty',label:'Type of sequence',opts:[['a','Arithmetic (add the same amount each time)'],['g','Geometric (multiply by the same amount each time)']]}],
 fields:h=>[['a','First term (a)','e.g. 3'],[h.ty==='a'?'d':'r',h.ty==='a'?'Common difference (d)':'Common ratio (r)',h.ty==='a'?'e.g. 4':'e.g. 2'],['n','Position (n)','e.g. 10']],
 run:(h,f)=>{const a=f.q('a'),c=f.q(h.ty==='a'?'d':'r'),nq=f.q('n');if(!nq.isInt()||nq.n<1n||nq.n>200n)return 'n must be a whole number from 1 to 200.';const n=Number(nq.n),N=new Q(n);let tn,sn,sym,steps,terms=[];
  const arith=h.ty==='a';if(arith){tn=a.add(N.sub(Q1).mul(c));sn=N.div(new Q(2)).mul(new Q(2).mul(a).add(N.sub(Q1).mul(c)));for(let i=0;i<8&&i<n+2;i++)terms.push(a.add(new Q(i).mul(c)));
   steps=['nth term: ⟦aₙ = a + (n − 1)d⟧','Substitute: ⟦a'+n+' = '+w(a)+' + ('+n+' − 1) × '+w(c)+'⟧','Calculate: ⟦a'+n+' = '+dq(tn)+'⟧','Sum of the first n terms: ⟦Sₙ = n/2 × (2a + (n − 1)d)⟧','Substitute: ⟦S'+n+' = '+n+'/2 × (2×'+w(a)+' + ('+n+' − 1)×'+w(c)+')⟧','Calculate: ⟦S'+n+' = '+dq(sn)+'⟧']}
  else{let pw=Q1;for(let i=0;i<n-1;i++)pw=pw.mul(c);tn=a.mul(pw);if(c.isOne())sn=a.mul(N);else sn=a.mul(Q1.sub(pw.mul(c))).div(Q1.sub(c));let t=a;for(let i=0;i<8&&i<n+2;i++){terms.push(t);t=t.mul(c)}
   steps=['nth term: ⟦aₙ = a × rⁿ⁻¹⟧','Substitute: ⟦a'+n+' = '+w(a)+' × '+w(c)+'^'+(n-1)+'⟧','Calculate: ⟦a'+n+' = '+dq(tn)+'⟧','Sum of the first n terms: ⟦Sₙ = a(1 − rⁿ) / (1 − r)⟧ (if r = 1 then Sₙ = n × a)','Calculate: ⟦S'+n+' = '+dq(sn)+'⟧']}
  const qt=q=>q.isInt()?(q.n>10n**30n||q.n<-(10n**30n)?sci(q.n):dq(q)):dq(q)+'  ≈ '+M.rnd(q.val());const info=[['First terms',terms.map(dq).join(', ')+', …'],['Sum of the first '+n+' terms',qt(sn),'t']];
  if(!arith&&c.abs().cmp(Q1)<0&&!c.z())info.push(['Sum to infinity (since |r| < 1)',dq(a.div(Q1.sub(c))),'m']);
  return{text:'Term '+n+' (aₙ) = '+qt(tn)+'     Sum of first '+n+' terms = '+qt(sn),steps,info,infoTitle:'More about this sequence'}}});
// ================= LOGARITHM & EXPONENT =================
mkTool('logarithm-calculator',{cols:2,fields:()=>[['b','Base (b)','e.g. 2'],['x','Number (x)','e.g. 8']],hint:'The base must be positive and not 1. The number must be positive.',
 run:(h,f)=>{const b=f.q('b'),x=f.q('x');if(b.n<=0n||b.isOne())return 'The base must be positive and not equal to 1.';if(x.n<=0n)return 'You can only take the logarithm of a positive number.';
  const y=Math.log(x.val())/Math.log(b.val());let ex=null;for(let k=-60;k<=60;k++){let p=Q1;try{for(let i=0;i<Math.abs(k);i++)p=p.mul(b);if(k<0)p=Q1.div(p);if(p.cmp(x)===0){ex=k;break}}catch(e){}}
  const bs=dq(b),xs=dq(x);return{text:'log base '+bs+' of '+xs+' = '+(ex!==null?ex:M.rnd(y,6)),note:ex!==null?'This is exact: '+bs+' to the power '+ex+' = '+xs:'',
   steps:['The meaning of a logarithm: if ⟦b^y = x⟧ then ⟦y = log_b(x)⟧','Change of base: ⟦log_b(x) = ln(x) / ln(b)⟧','Substitute: ⟦y = ln('+xs+') / ln('+bs+') = '+F(Math.log(x.val()),6)+' / '+F(Math.log(b.val()),6)+'⟧','y = '+M.rnd(y,6),'Check: '+bs+' to the power '+M.rnd(y,6)+' = '+F(Math.pow(b.val(),y),6)],
   infoTitle:'Other logarithms of '+xs,info:[['Common log (base 10)',F(Math.log10(x.val()),6)],['Natural log (base e)',F(Math.log(x.val()),6)],['Binary log (base 2)',F(Math.log2(x.val()),6)]]}}});
mkTool('exponent-calculator',{cols:2,fields:()=>[['a','Base (a)','e.g. 2'],['e','Exponent (n)','e.g. 10 or −2 or 1/2']],hint:'Exponents can be negative, decimals or fractions.',
 run:(h,f)=>{const a=f.q('a'),e=f.q('e');if(e.isInt()){if(a.z()&&e.n<=0n)return 'Zero cannot be raised to zero or a negative power.';const k=Number(e.n<0n?-e.n:e.n);if(k>400)return 'Please use an exponent between −400 and 400.';let p=Q1;for(let i=0;i<k;i++)p=p.mul(a);const V=e.n<0n?Q1.div(p):p;
   const s=V.isInt()?sci(V.n):dq(V)+'  ≈ '+(Math.abs(V.val())<1e-6||Math.abs(V.val())>1e12?V.val().toExponential(6).replace('-','−'):M.rnd(V.val(),8));
   return{text:dq(a)+' to the power '+dq(e)+' = '+s,steps:e.n<0n?['A negative exponent means reciprocal: ⟦a^(−n) = 1 / aⁿ⟧','⟦'+w(a)+'^('+dq(e)+') = 1 / '+w(a)+'^'+k+'⟧','Calculate: '+dq(V)]:['Multiply the base by itself '+k+' times: ⟦'+w(a)+'^'+k+'⟧','Result: '+s]}}
  if(a.n<=0n)return 'For fraction or decimal exponents, the base must be positive.';const V=Math.pow(a.val(),e.val());return{text:dq(a)+' to the power '+dq(e)+' ≈ '+(Math.abs(V)<1e-6||Math.abs(V)>1e12?V.toExponential(6):M.rnd(V,8)),steps:['A fractional exponent is a root: ⟦a^(p/q) = q-th root of (aᵖ)⟧','For example, the power 1/2 means the square root.','Result ≈ '+M.rnd(V,8)]}}});
// ================= SURDS =================
const sqS=n=>M.sqrtSimp(BI(n)),rad=(s,r)=>r===1n?String(s):(s===1n?'':String(s))+'√'+r,cf=x=>x===1n?'':String(x);
mkTool('surd-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['s','Simplify a square root'],['r','Rationalise a denominator: a / (b + c√d)'],['a','Add or subtract: a√b ± c√d']]}],
 fields:h=>h.md==='s'?[['n','Number under the root','e.g. 72']]:h.md==='r'?[['a','a (top)','e.g. 6'],['b','b','e.g. 2'],['c','c (can be negative)','e.g. 1'],['d','d (under the root)','e.g. 3']]:[['a','a','e.g. 3'],['b','b (under the root)','e.g. 8'],['c','c (use a negative for subtracting)','e.g. 2'],['d','d (under the root)','e.g. 18']],hint:'Whole numbers only.',
 run:(h,f)=>{const I=id=>{const q=f.q(id);return q&&q.isInt()?q.n:null},v={};for(const id of['n','a','b','c','d'])if(f.has(id)){v[id]=I(id);if(v[id]===null)return 'Please use whole numbers.'}
  if(h.md==='s'){const n=v.n;if(n<0n)return 'The number under the root cannot be negative.';const[s,r]=sqS(n);return{main:'√'+n+' = '+rad(s,r),approx:r===1n?'':'≈ '+M.rnd(Math.sqrt(Number(n)),6),steps:r===1n?['⟦√'+n+'⟧ is a perfect square: ⟦'+s+'² = '+n+'⟧','So ⟦√'+n+' = '+s+'⟧']:['Find the biggest perfect square that divides '+n+': ⟦'+s+'² = '+s*s+'⟧, and ⟦'+n+' = '+s*s+' × '+r+'⟧','⟦√'+n+' = √('+s*s+' × '+r+') = √'+s*s+' × √'+r+'⟧','⟦√'+n+' = '+rad(s,r)+'⟧']}}
  if(h.md==='a'){const[s1,r1]=sqS(v.b<0n?-v.b:v.b),[s2,r2]=sqS(v.d<0n?-v.d:v.d),A=v.a*s1,C=v.c*s2;if(v.b<0n||v.d<0n)return 'Numbers under roots must be positive.';
   const steps=['Simplify each root: ⟦√'+v.b+' = '+rad(s1,r1)+'⟧ and ⟦√'+v.d+' = '+rad(s2,r2)+'⟧','So the expression is ⟦'+v.a+'×'+rad(s1,r1)+' + ('+v.c+')×'+rad(s2,r2)+'⟧ = ⟦'+rad(A,r1).replace(/^1(?=√)/,'')+(C<0n?' − ':' + ')+rad(C<0n?-C:C,r2)+'⟧'];
   if(r1===r2){const t=A+C;steps.push('The roots match (both √'+r1+'), so combine the numbers in front: ⟦('+A+' + '+C+')√'+r1+'⟧');return{main:t===0n?'0':rad(t,r1).replace(/^−?1(?=√)/,x=>x[0]==='−'?'−':''),approx:'≈ '+M.rnd(Number(t)*Math.sqrt(Number(r1)),6),steps}}
   steps.push('The roots are different, so the terms cannot be combined.');return{main:rad(A,r1)+(C<0n?' − ':' + ')+rad(C<0n?-C:C,r2),approx:'≈ '+M.rnd(Number(A)*Math.sqrt(Number(r1))+Number(C)*Math.sqrt(Number(r2)),6),steps}}
  let{a,b,c,d}=v;if(d<=0n)return 'd must be a positive whole number.';const steps=[];const[s,r]=sqS(d);if(s>1n){steps.push('Simplify the root first: ⟦√'+d+' = '+rad(s,r)+'⟧, so c becomes '+c*s+' and d becomes '+r);c*=s;d=r}
  if(d===1n)return 'The root is a whole number here, so no rationalising is needed: just work out the bottom as normal.';const den=b*b-c*c*d;if(den===0n)return 'This bottom equals zero, so the fraction is undefined.';
  const bot=(x,y)=>(x===0n?'':x+(y<0n?' − ':' + '))+(x===0n?(y<0n?'−':''):'')+cf(y<0n?-y:y)+'√'+d,conj=(x,y)=>bot(x,-y);
  steps.unshift('Original: ⟦'+a+' / ('+bot(b,c)+')⟧');steps.push('Multiply top and bottom by the conjugate (change the sign between the terms): ⟦'+conj(b,c)+'⟧','Bottom: ⟦('+bot(b,c)+')('+conj(b,c)+') = '+b+'² − '+c+'²×'+d+' = '+b*b+' − '+c*c*d+' = '+den+'⟧ (no root left)');
  let p=a*b,q=-a*c;steps.push('Top: ⟦'+a+'('+conj(b,c)+') = '+(p===0n?'':p)+(q<0n?' − ':(p===0n?'':' + '))+cf(q<0n?-q:q)+'√'+d+'⟧');
  let g=M.gcdB(M.gcdB(p,q),den);if(den<0n)g=-g;p/=g;q/=g;const dd=den/g,num=(p===0n?'':String(p))+(q<0n?(p===0n?'−':' − '):(p===0n?'':' + '))+cf(q<0n?-q:q)+'√'+d;
  return{main:dd===1n?num:(p!==0n&&q!==0n?'('+num+')':num)+' / '+dd,approx:'≈ '+M.rnd(Number(a)/(Number(b)+Number(c)*Math.sqrt(Number(d))),6),steps:[...steps,'Simplify: ⟦'+(dd===1n?num:'('+num+') / '+dd)+'⟧']}}});
// ================= MATRIX =================
const mat=(rows)=>'<span class="math" data-p="'+ea('['+rows.map(r=>r.join(' ')).join(' ; ')+']')+'"><span class="mat" style="grid-template-columns:repeat('+rows[0].length+',auto)">'+rows.map(r=>r.map(x=>'<span>'+mh(x)+'</span>').join('')).join('')+'</span></span>';
const det2=(a,b,c,d)=>a.mul(d).sub(b.mul(c)),minor=(m,i,j)=>m.filter((_,r)=>r!==i).map(r=>r.filter((_,c)=>c!==j));
const det=m=>m.length===1?m[0][0]:m.length===2?det2(m[0][0],m[0][1],m[1][0],m[1][1]):m[0].reduce((s,x,j)=>s.add((j%2?x.neg():x).mul(det(minor(m,0,j)))),Q0);
mkTool('matrix-calculator',{heads:[{id:'sz',label:'Matrix size',opts:[['2','2 × 2'],['3','3 × 3']]},{id:'op',label:'Operation',opts:[['det','Determinant'],['inv','Inverse'],['tr','Transpose'],['adj','Adjugate (adjoint)']]}],
 cols:h=>+h.sz===3?3:2,fields:h=>{const n=+h.sz,o=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)o.push(['m'+i+j,'Row '+(i+1)+' · Col '+(j+1),'0']);return o},hint:'Type whole numbers, decimals or fractions like 1/2.',
 run:(h,f)=>{const n=+h.sz,m=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f.q('m'+i+j))),S=x=>dq(x),D=det(m),mr=r=>r.map(S);
  const detSteps=n===2?['For a 2 × 2 matrix: ⟦det = ad − bc⟧','⟦det = ('+w(m[0][0])+')('+w(m[1][1])+') − ('+w(m[0][1])+')('+w(m[1][0])+') = '+S(D)+'⟧']:['Expand along the first row: ⟦det = a(ei − fh) − b(di − fg) + c(dh − eg)⟧','⟦det = '+m[0].map((x,j)=>(j%2?'−':'+')+' '+w(x)+'×('+S(det(minor(m,0,j)))+')').join(' ').replace(/^\+ /,'')+'⟧','⟦det = '+S(D)+'⟧'];
  if(h.op==='det')return{text:'Determinant = '+S(D)+(D.isInt()?'':'  ≈ '+M.rnd(D.val())),steps:detSteps,note:D.z()?'The determinant is 0, so the matrix has no inverse (it is singular).':''};
  if(h.op==='tr'){const t=m[0].map((_,j)=>m.map(r=>r[j]));return{html:mat(t.map(mr)),steps:['Swap rows and columns: the entry in row i, column j moves to row j, column i.']}}
  const cof=m.map((r,i)=>r.map((_,j)=>{const mn=n===2?m[1-i][1-j]:det(minor(m,i,j));return((i+j)%2?mn.neg():mn)})),adj=cof[0].map((_,j)=>cof.map(r=>r[j]));
  const cs=['Cofactor matrix (each entry is a minor with a + or − sign): '+cof.map(r=>'['+mr(r).join('  ')+']').join('  ;  '),'Adjugate = the transpose of the cofactor matrix.'];
  if(h.op==='adj')return{html:mat(adj.map(mr)),steps:cs};
  if(D.z())return 'This matrix has no inverse because its determinant is 0.';
  return{html:mat(adj.map(r=>r.map(x=>S(x.div(D))))),note:'Inverse = (1 / det) × adjugate, with det = '+S(D),steps:[...detSteps,...cs,'Inverse = (1 / '+S(D)+') × adjugate: divide every entry of the adjugate by '+S(D)+'.'],check:['Check: A × A⁻¹ = the identity matrix ✓']}}});
// ================= INEQUALITIES =================
const kpx='<div class="kp" role="group" aria-label="Math keys">'+['x','y','^','(',')','+','−','×','÷','<','>','≤','≥','⌫'].map(k=>'<button type="button" data-k="'+k+'">'+k+'</button>').join('')+'</div>';
SOLVERS['inequality-calculator']={ui:'<div class="field"><label for="q">Type your inequality</label><input id="q" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. 2x + 3 ≤ 11">'+kpx+exs(['2x+3<=11','-3x>12','x^2-5x+6>0','(x-1)(x+2)<0'])+'<div class="hint">Use &lt; &gt; ≤ ≥ (or &lt;= and &gt;=). One letter only.</div></div>',init:textInit,
 run(){const q=$('#q').value.trim();if(!q)return clear();try{
  const s=q.replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/=</g,'<=').replace(/=>/g,'>='),m=s.match(/(<=|>=|<|>)/g);if(!m||m.length!==1)throw new Error('Type exactly one inequality sign: <, >, ≤ or ≥.');
  const op=m[0],parts=s.split(op),l=M.parseR(parts[0]),r=M.parseR(parts[1]),vs=M.rVars(l,r);if(vs.length!==1)throw new Error('Use exactly one letter, for example x.');
  const v=vs[0],nl=M.rNorm(l),nr=M.rNorm(r);if(!M.pIsConst(nl.d)||!M.pIsConst(nr.d))throw new Error('A letter in the bottom of a fraction is not supported yet.');
  const P0=M.pAdd(M.pMul(nl.n,nr.d),M.pMul(nr.n,nl.d),-1),deg=M.pDeg(P0,v),cf=M.uniCoefs(P0,v).map(x=>x.val()),pv=x=>cf.reduceRight((a,b)=>a*x+b,0),strict=op==='<'||op==='>',less=op[0]==='<',sym=op.replace('<=','≤').replace('>=','≥'),steps=['Start with: ⟦'+M.rStr(nl)+' '+sym+' '+M.rStr(nr)+'⟧'];
  if(!P0.size||deg===0){const c=pv(0),ok=c===0?!strict:less?c<0:c>0;throw new Error(ok?'This is always true: every number works.':'This is never true: no number works.')}
  const S=M.solveFor(nl,nr,v),roots=S.sols.filter(x=>x.im===0).map(x=>({val:x.v!==undefined?x.v:x.re,t:x.rhs.replace('±','')})).sort((a,b)=>a.val-b.val);let main,iv;
  if(deg===1){const rt=roots[0],flip=cf[1]<0,lf=flip?!less:less;steps.push('Solve like an equation to find the critical value: ⟦'+v+' = '+rt.t+'⟧');if(flip)steps.push('The letter ended up with a negative number in front, so dividing flips the inequality sign.');
   const s2=lf?(strict?'<':'≤'):(strict?'>':'≥');main=v+' '+s2+' '+rt.t;iv=lf?'(−∞, '+rt.t+(strict?')':']'):(strict?'(':'[')+rt.t+', ∞)'}
  else{steps.push('Find where the expression equals 0 (the critical values): '+(roots.length?roots.map(x=>v+' = '+x.t).join(' and '):'it never equals 0'),'Test a number in each region to see where the inequality is true.');
   const incl=!strict,bd=[-Infinity,...roots.map(x=>x.val),Infinity],reg=[];
   for(let i=0;i<bd.length-1;i++){const a=bd[i],b=bd[i+1],mid=a===-Infinity?(isFinite(b)?b-1:0):b===Infinity?a+1:(a+b)/2,val=pv(mid);reg.push({a,b,ai:i?roots[i-1].t:null,bi:i<roots.length?roots[i].t:null,ok:less?val<0:val>0})}
   const out=[];reg.forEach(g=>{if(!g.ok)return;const p=out[out.length-1];if(p&&incl&&p.b===g.a){p.b=g.b;p.bi=g.bi}else out.push({...g})});
   if(incl)roots.forEach((x,i)=>{if(!reg[i].ok&&!reg[i+1].ok)out.push({a:x.val,b:x.val,ai:x.t,bi:x.t,pt:true})});out.sort((p,q)=>p.a-q.a);
   if(!out.length)throw new Error('This is never true: no number works.');if(out.length===1&&out[0].a===-Infinity&&out[0].b===Infinity)throw new Error('This is always true: every number works.');
   const wd=g=>g.pt?v+' = '+g.ai:(g.a===-Infinity?'':v+' '+(incl?'≥':'>')+' '+g.ai)+(g.a===-Infinity||g.b===Infinity?'':' and ')+(g.b===Infinity?'':v+' '+(incl?'≤':'<')+' '+g.bi),iw=g=>g.pt?'{'+g.ai+'}':(g.a===-Infinity?'(−∞':(incl?'[':'(')+g.ai)+', '+(g.b===Infinity?'∞)':g.bi+(incl?']':')'));
   main=out.map(wd).join('  or  ');iv=out.map(iw).join(' ∪ ');out.forEach(g=>steps.push('The region '+iw(g)+' makes it true.'))}
  steps.push('Solution: ⟦'+main+'⟧');setResult('<span class="ans">'+mb(main)+'</span>'+sub('Interval notation: '+iv));$('#work').innerHTML=stepsHTML(steps)+'<canvas id="plot" hidden></canvas>';
  if(deg<=6){const xs=roots.map(x=>x.val);plot($('#plot'),[{f:pv}],roots.map(x=>({x:x.val,y:0,below:true,t:'('+M.rnd(x.val,3)+', 0)'})),domain(xs.length?xs:[0]))}}catch(e){fail(friendly(e))}}};
// ================= WORD PROBLEMS =================
const nm=(id,d)=>{const e=$('#'+id),t=e&&e.value.trim();return t?t.slice(0,24):d};
const fq=q=>q.isInt()?F(Number(q.n),0):F(q.val(),2),eqS=(s,v)=>{const{l,r}=M.parseEq(s);return M.solveFor(l,r,v)},qv=S=>S.sols[0]&&S.sols[0].q,NONE='There is no sensible answer for these numbers. Check the values in your question.';
const WP={
 age:{n:'Ages: "a times as old", then some years later',f:h=>[['A','Older person (name)','Older person','topt'],['B','Younger person (name)','Younger person','topt'],['k','The older is … times the younger now','e.g. 4'],['m','After some years the older is … times the younger','e.g. 3'],['y','Number of years later','e.g. 5']],
  run:f=>{const k=f.q('k'),m=f.q('m'),y=f.q('y'),A=nm('A','Older'),B=nm('B','Younger');const S=eqS(`(${k})x+(${y})=(${m})(x+(${y}))`,'x'),x=qv(S);if(!x||x.n<=0n)return NONE;const o=x.mul(k);
   return{text:B+' is '+fq(x)+' years old now and '+A+' is '+fq(o),steps:[`Let the younger person's age now be ⟦x⟧. The older is ${dq(k)} times as old, so ⟦${dq(k)}x⟧.`,`After ${dq(y)} years: younger = ⟦x + ${dq(y)}⟧ and older = ⟦${dq(k)}x + ${dq(y)}⟧.`,`Then the older is ${dq(m)} times the younger: ⟦${dq(k)}x + ${dq(y)} = ${dq(m)}(x + ${dq(y)})⟧`,...S.steps.slice(1),`So ⟦x = ${dq(x)}⟧. ${B}: ${fq(x)} years. ${A}: ⟦${dq(k)} × ${dq(x)} = ${dq(o)}⟧ years.`],check:[`Check: after ${dq(y)} years they are ${fq(x.add(y))} and ${fq(o.add(y))}, and ${fq(o.add(y))} ÷ ${fq(x.add(y))} = ${dq(m)} ✓`]}}},
 cons:{n:'Consecutive numbers with a given sum',f:h=>[['t','Type of numbers','','sel',[['1','consecutive whole numbers'],['2','consecutive even numbers'],['3','consecutive odd numbers']]],['k','How many numbers','e.g. 3'],['S','Their sum','e.g. 48']],
  run:f=>{const k=f.q('k'),Sm=f.q('S'),t=f.raw('t');if(!k.isInt()||k.n<2n||k.n>20n)return 'The count must be a whole number from 2 to 20.';const kk=Number(k.n),d=t==='1'?1:2,add=d*kk*(kk-1)/2,S=eqS(`${kk}x+${add}=(${Sm})`,'x'),x=qv(S);
   if(!x||!x.isInt()||(t==='2'&&x.n%2n!==0n)||(t==='3'&&x.n%2n===0n))return 'No such numbers exist for these values (the first number would not be a suitable '+(t==='1'?'whole number':t==='2'?'even number':'odd number')+').';
   const nums=Array.from({length:kk},(_,i)=>x.n+BI(i*d)),lbl=['whole numbers','even numbers','odd numbers'][t-1],ex=kk<=5?Array.from({length:kk},(_,i)=>i===0?'x':'(x + '+i*d+')').join(' + '):'x + (x + '+d+') + (x + '+2*d+') + … + (x + '+(kk-1)*d+')';
   return{text:'The numbers are '+nums.join(', '),steps:[`Let the first number be ⟦x⟧. The next ones go up by ${d}.`,`Their sum: ⟦${ex} = ${dq(Sm)}⟧`,`Collect like terms: ⟦${kk}x + ${add} = ${dq(Sm)}⟧`,...S.steps.slice(1),`So the first number is ⟦x = ${dq(x)}⟧ and the ${kk} consecutive ${lbl} are ${nums.join(', ')}.`],check:[`Check: ${nums.join(' + ')} = ${nums.reduce((a,b)=>a+b,0n)} ✓`]}}},
 share:{n:'Sharing an amount in a ratio',f:h=>[['T','Amount to share','e.g. 90000'],['R','Ratio, like 2:3:5','2:3:5','text']],
  run:f=>{const T=f.q('T'),rs=f.raw('R').split(/[:\s,]+/).filter(Boolean).map(M.qIn);if(rs.length<2||rs.some(x=>!x||x.n<=0n))return 'Write the ratio with positive numbers, like 2:3:5.';const tot=rs.reduce((a,b)=>a.add(b),Q0),one=T.div(tot);
   return{text:'The shares are '+rs.map(x=>fq(one.mul(x))).join(', '),steps:['Add the ratio parts: ⟦'+rs.map(dq).join(' + ')+' = '+dq(tot)+'⟧ parts in total','Value of one part: ⟦'+dq(T)+' ÷ '+dq(tot)+' = '+dq(one)+'⟧',...rs.map((x,i)=>'Share '+(i+1)+': ⟦'+dq(x)+' × '+dq(one)+' = '+dq(one.mul(x))+'⟧')],check:['Check: '+rs.map(x=>fq(one.mul(x))).join(' + ')+' = '+fq(T)+' ✓']}}},
 meet:{n:'Distance, speed and time: two travellers',f:h=>[['dr','How are they moving?','','sel',[['t','towards each other'],['s','the same way (the faster one catches up)']]],['D','Distance between them (km)','e.g. 300'],['v1','Speed of the first (km/h)','e.g. 60'],['v2','Speed of the second (km/h)','e.g. 40']],
  run:f=>{const D=f.q('D'),v1=f.q('v1'),v2=f.q('v2'),tw=f.raw('dr')==='t';if(!tw&&v1.cmp(v2)<=0)return 'For the same direction, the first traveller must be faster than the second.';const S=eqS(tw?`${v1}t+${v2}t=${D}`:`${v1}t-${v2}t=${D}`,'t'),t=qv(S);if(!t||t.n<=0n)return NONE;const hr=Math.floor(t.val()),mi=Math.round((t.val()-hr)*60);
   return{text:'They meet after '+fq(t)+' hours'+(t.isInt()?'':' ('+hr+' h '+mi+' min)'),steps:['Let ⟦t⟧ be the time in hours until they meet. Distance = speed × time.',`In ⟦t⟧ hours the first travels ⟦${dq(v1)}t⟧ km and the second travels ⟦${dq(v2)}t⟧ km.`,tw?`They are moving towards each other, so together they cover the gap: ⟦${dq(v1)}t + ${dq(v2)}t = ${dq(D)}⟧`:`The faster one gains on the slower one, so the gap closes: ⟦${dq(v1)}t − ${dq(v2)}t = ${dq(D)}⟧`,...S.steps.slice(1),`They meet after ⟦t = ${dq(t)}⟧ hours.`],check:[`The first traveller covers ${fq(v1.mul(t))} km before they meet ✓`],infoTitle:'Where they meet',info:[['Distance travelled by the first',fq(v1.mul(t))+' km'],['Distance travelled by the second',fq(v2.mul(t))+' km']]}}},
 work:{n:'Work done together (pipes, workers)',f:h=>[['a','First finishes alone in (days)','e.g. 6'],['b','Second finishes alone in (days)','e.g. 12']],
  run:f=>{const a=f.q('a'),b=f.q('b');if(a.n<=0n||b.n<=0n)return 'The times must be positive numbers.';const S=eqS(`1/(${a})+1/(${b})=1/t`,'t'),t=qv(S);return{text:'Together they finish in '+fq(t)+' days',steps:['In one day the first does ⟦1/'+dq(a)+'⟧ of the job and the second does ⟦1/'+dq(b)+'⟧.','Let ⟦t⟧ be the days needed together. In one day they do ⟦1/t⟧ of the job:','⟦1/'+dq(a)+' + 1/'+dq(b)+' = 1/t⟧',...S.steps.slice(1),'Together they take ⟦t = '+dq(t)+'⟧ days.'],check:['In '+fq(t)+' days: '+fq(t.div(a))+' + '+fq(t.div(b))+' = '+fq(t.div(a).add(t.div(b)))+' of the job ✓']}}},
 rect:{n:'Rectangle with a given perimeter',f:h=>[['rl','How are the sides related?','','sel',[['d','the length is … more than the width'],['m','the length is … times the width']]],['P','Perimeter','e.g. 40'],['k','The "more than" amount or the multiple','e.g. 4']],
  run:f=>{const P=f.q('P'),k=f.q('k'),d=f.raw('rl')==='d',S=eqS(d?`2(x+(x+(${k})))=(${P})`:`2(x+(${k})x)=(${P})`,'x'),x=qv(S);if(!x||x.n<=0n)return NONE;const L=d?x.add(k):x.mul(k);if(L.n<=0n)return NONE;
   return{text:'Width = '+fq(x)+',  Length = '+fq(L)+',  Area = '+fq(x.mul(L)),steps:['Let the width be ⟦x⟧. The length is '+(d?'⟦x + '+dq(k)+'⟧':'⟦'+dq(k)+'x⟧')+'.','Perimeter = 2 × (width + length): ⟦2('+(d?'x + (x + '+dq(k)+')':'x + '+dq(k)+'x')+') = '+dq(P)+'⟧',...S.steps.slice(1),'Width ⟦x = '+dq(x)+'⟧, length = '+fq(L)+', area = width × length = '+fq(x.mul(L))],check:['Perimeter = 2 × ('+fq(x)+' + '+fq(L)+') = '+fq(x.add(L).mul(new Q(2)))+' ✓']}}},
 tix:{n:'Two items with a total number and total cost',f:h=>[['n1','First item (name)','Adult tickets','topt'],['n2','Second item (name)','Child tickets','topt'],['p1','Price of one first item','e.g. 500'],['p2','Price of one second item','e.g. 300'],['N','Total number of items','e.g. 20'],['M','Total money','e.g. 8000']],
  run:f=>{const p1=f.q('p1'),p2=f.q('p2'),N=f.q('N'),Mo=f.q('M'),n1=nm('n1','first item'),n2=nm('n2','second item'),S=M.solveSys(['x+y='+N,p1+'x+'+p2+'y='+Mo]);if(S.type!=='one')return 'These numbers do not give one clear answer. Check the prices and totals.';const x=S.sol.x,y=S.sol.y;
   if(!x.isInt()||!y.isInt()||x.n<0n||y.n<0n)return 'These numbers do not give whole, positive counts, so there is no sensible answer. Check the values.';
   return{text:dq(x)+' × '+n1+'  and  '+dq(y)+' × '+n2,steps:[`Let ⟦x⟧ be the number of ${n1} and ⟦y⟧ the number of ${n2}.`,`Total number: ⟦x + y = ${dq(N)}⟧.  Total money: ⟦${dq(p1)}x + ${dq(p2)}y = ${dq(Mo)}⟧.`,'Solve the two equations together:',...S.steps],check:[`Check: ${dq(x)} + ${dq(y)} = ${dq(N)} and ${dq(p1)}×${dq(x)} + ${dq(p2)}×${dq(y)} = ${dq(p1.mul(x).add(p2.mul(y)))} ✓`]}}}};
mkTool('word-problem-solver',{heads:[{id:'ty',label:'What kind of problem is it?',opts:Object.entries(WP).map(([k,v])=>[k,v.n])}],fields:h=>WP[h.ty].f(h),hint:'Fill in the numbers from your question. The solver sets up the equation and solves it step by step.',run:(h,f)=>WP[h.ty].run(f)});
TX.H.mkTool=mkTool;TX.H.render=render;TX.H.F=F;
})();

(()=>{
const{mkTool,F}=TX.H,{plot,domain}=TX.H;const dq=M.dq;
const SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=s=>String(s).replace(/-/g,'⁻').replace(/\d/g,d=>SUPD[d]);
const dispRaw=raw=>{raw=String(raw).trim().replace(/-/g,'−');const m=raw.match(/^(−?[\d.]+)[eE]([−+]?\d+)$/);return m?m[1]+' × 10'+sup(m[2].replace('+','').replace('−','-')):raw};
const paren=s=>/^\d+(\.\d+)?$/.test(s)?s:'('+s+')';
const fmtV=x=>{if(!isFinite(x))return String(x);if(x===0)return '0';const a=Math.abs(x);if(a>=1e6||a<1e-3){const[m,e]=x.toExponential(4).split('e');return m.replace(/\.?0+$/,'').replace('-','−')+' × 10'+sup(String(+e))}return Number(x.toPrecision(6)).toLocaleString('en-US',{maximumFractionDigits:8}).replace('-','−')};
const G=[['9.8','9.8 m/s² (standard)'],['10','10 m/s² (often used in exams)'],['9.81','9.81 m/s²']];
// put x between factors that were written side by side, e.g. at² becomes 2 × 10²
function subst(t,vt){const T=t.match(/[A-Za-z]|\d+(?:\.\d+)?|[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\s+|[^]/g)||[];let o='',prev=false;for(const k of T){const fac=/^[A-Za-z]$/.test(k)||/^\d/.test(k);if(fac){if(prev)o+=' × ';o+=/^[A-Za-z]$/.test(k)?vt(k):k;prev=true}else{o+=k;prev=/^[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(k)&&prev}}
 const mp=(s,i)=>{let d=0;for(let k=i;k<s.length;k++){if(s[k]==='(')d++;else if(s[k]===')'&&!--d)return k}return -1},wr=s=>/ /.test(s)&&!(s[0]==='('&&mp(s,0)===s.length-1)?'('+s+')':s;
 let d=0,at=-1;for(let k=0;k<o.length;k++){if(o[k]==='(')d++;else if(o[k]===')')d--;else if(d===0&&o.substr(k,3)===' / '){at=k;break}}
 return at<0?o:wr(o.slice(0,at))+' / '+wr(o.slice(at+3))}
// ---- core: rearrange symbolically, substitute numbers, solve exactly ----
function pcalc(eq,unk,known,meta,disp,o){o=o||{};const sym=c=>(meta[c]&&meta[c][2])||c,S=s=>s.replace(/[A-Za-z]/g,sym),u=o.unit?' '+o.unit:'';
 const{l,r}=M.parseEq(eq),sy=M.solveFor(l,r,unk),subs=eq.replace(/[A-Za-z]/g,ch=>known[ch]?'('+known[ch].q.toString()+')':ch),pe=M.parseEq(subs),sn=M.solveFor(pe.l,pe.r,unk);
 if(sn.kind==='all')return 'Every value would work with these numbers, so the unknown cannot be found.';if(sn.kind==='none'||!sn.sols.length)return 'These values do not fit this formula (for example a zero where it cannot be zero).';
 let vals=[...new Set(sn.sols.filter(x=>x.im===0).map(x=>+(x.v!==undefined?x.v:x.re).toPrecision(10)))];if(!vals.length)return 'There is no real answer for these values (the result would be a complex number).';
 let note='';if(o.pos){const p=vals.filter(x=>x>1e-12);if(!p.length)return 'There is no positive answer for these values.';if(p.length<vals.length)note='A negative '+meta[unk][0].toLowerCase()+' is not possible, so that answer is left out.';vals=p}
 vals.sort((a,b)=>a-b);const steps=['Formula: ⟦'+disp+'⟧'];
 if(sy.kind==='linear'&&sn.kind==='linear'){const vt=ch=>known[ch]?paren(dispRaw(known[ch].raw)):ch;steps.push('Make '+sym(unk)+' the subject: ⟦'+S(sy.main)+'⟧','Substitute the values: ⟦'+sym(unk)+' = '+subst(sy.sols[0].rhs,vt)+'⟧','Calculate: ⟦'+sym(unk)+' = '+fmtV(vals[0])+'⟧'+u)}
 else steps.push('Make '+sym(unk)+' the subject: ⟦'+S(sy.main)+'⟧','Substitute the values and solve:',...sn.steps,vals.length>1?'The answers are: '+vals.map(fmtV).join(' or ')+u:'Answer: '+fmtV(vals[0])+u);
 return{vals,steps,check:sn.check||[],note}}
// ---- generic formula tool: pick formula, pick the unknown, fill the rest ----
function physTool(slug,FL,opt){opt=opt||{};const heads=[];if(FL.length>1)heads.push({id:'fm',label:'Formula',opts:FL.map((f,i)=>[i,f.n+': '+f.disp])});if(opt.heads)heads.push(...opt.heads);
 mkTool(slug,{heads,hint:opt.hint||'Use the units shown. You can type decimals, fractions and numbers like 5.97e24.',
  fields:h=>{const f=FL[+h.fm||0],L=Object.keys(f.v),unk=L.includes(h.find)?h.find:L[0],ul=opt.ulab?opt.ulab(h):{};
   return[['find','What do you want to find?','','selh',L.map(l=>[l,f.v[l][0]+' ('+f.v[l][2]+')'])],...L.filter(l=>l!==unk).map(l=>{const m=f.v[l],un=ul[l]||m[1],lb=m[0]+(un?' ('+un+')':'');return m[3]?[l,lb,'','sel',m[3]]:[l,lb,'e.g. '+(m[4]||'10')]})]},
  run:(h,fx)=>{const f=FL[+h.fm||0],L=Object.keys(f.v),unk=L.includes(h.find)?h.find:L[0],ul=opt.ulab?opt.ulab(h):{},known={};
   for(const l of L)if(l!==unk)known[l]={q:fx.q(l),raw:fx.raw(l)};const un=ul[unk]||f.v[unk][1],r=pcalc(f.eq,unk,known,f.v,f.disp,{unit:un,pos:f.v[unk][5]});if(typeof r==='string')return r;
   const s=f.v[unk][2];return{text:s+' = '+r.vals.map(fmtV).join(' or ')+(un?' '+un:''),note:r.note,steps:r.steps,check:r.check}}})}
const V=(name,unit,sym,opts,ex,pos)=>[name,unit,sym,opts,ex,pos];
physTool('force-calculator',[
 {n:'Newton\'s second law',disp:'F = m × a',eq:'F=m*a',v:{F:V('Force','N','F'),m:V('Mass','kg','m',0,'5',1),a:V('Acceleration','m/s²','a')}},
 {n:'Weight',disp:'W = m × g',eq:'W=m*g',v:{W:V('Weight','N','W'),m:V('Mass','kg','m',0,'5',1),g:V('Gravity','m/s²','g',G)}},
 {n:'Friction',disp:'F = μ × R',eq:'F=u*R',v:{F:V('Friction force','N','F'),u:V('Coefficient of friction','','μ',0,'0.4',1),R:V('Normal reaction','N','R',0,'50',1)}},
 {n:'Hooke\'s law (springs)',disp:'F = k × e',eq:'F=k*e',v:{F:V('Force','N','F'),k:V('Spring constant','N/m','k',0,'200',1),e:V('Extension','m','e',0,'0.05')}}]);
physTool('speed-distance-time-calculator',[{n:'Speed',disp:'v = d / t',eq:'v=d/t',v:{v:V('Speed','','v'),d:V('Distance','','d'),t:V('Time','','t',0,'2',1)}}],
 {heads:[{id:'us',label:'Units',opts:[['kmh','km, hours, km/h'],['ms','metres, seconds, m/s'],['mph','miles, hours, mph']]}],hint:'Pick the units that match your question. The calculation works the same in any units, as long as you keep them consistent.',ulab:h=>({kmh:{v:'km/h',d:'km',t:'hours'},ms:{v:'m/s',d:'m',t:'s'},mph:{v:'mph',d:'miles',t:'hours'}}[h.us||'kmh'])});
physTool('momentum-calculator',[
 {n:'Momentum',disp:'p = m × v',eq:'p=m*v',v:{p:V('Momentum','kg m/s','p'),m:V('Mass','kg','m',0,'4',1),v:V('Velocity','m/s','v')}},
 {n:'Impulse',disp:'F × t = m × (v − u)',eq:'F*t=m*(v-u)',v:{F:V('Force','N','F'),t:V('Time','s','t',0,'0.5',1),m:V('Mass','kg','m',0,'2',1),v:V('Final velocity','m/s','v'),u:V('Initial velocity','m/s','u')}},
 {n:'Collision (momentum is conserved)',disp:'m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂',eq:'a*b+c*d=a*e+c*f',v:{e:V('Final velocity of object 1','m/s','v₁'),a:V('Mass of object 1','kg','m₁',0,'2',1),b:V('Initial velocity of object 1','m/s','u₁'),c:V('Mass of object 2','kg','m₂',0,'3',1),d:V('Initial velocity of object 2','m/s','u₂'),f:V('Final velocity of object 2','m/s','v₂')}}]);
physTool('work-energy-power-calculator',[
 {n:'Work done',disp:'W = F × d',eq:'W=F*d',v:{W:V('Work done','J','W'),F:V('Force','N','F'),d:V('Distance moved','m','d')}},
 {n:'Power (from work)',disp:'P = W / t',eq:'P=W/t',v:{P:V('Power','W','P'),W:V('Work done','J','W'),t:V('Time','s','t',0,'4',1)}},
 {n:'Power (from force and speed)',disp:'P = F × v',eq:'P=F*v',v:{P:V('Power','W','P'),F:V('Force','N','F'),v:V('Speed','m/s','v')}},
 {n:'Kinetic energy',disp:'E = 1/2 × m × v²',eq:'E=1/2*m*v^2',v:{E:V('Kinetic energy','J','E'),m:V('Mass','kg','m',0,'2',1),v:V('Speed','m/s','v')}},
 {n:'Potential energy',disp:'E = m × g × h',eq:'E=m*g*h',v:{E:V('Potential energy','J','E'),m:V('Mass','kg','m',0,'2',1),g:V('Gravity','m/s²','g',G),h:V('Height','m','h')}},
 {n:'Efficiency',disp:'η = (Eout / Ein) × 100',eq:'n=(o/i)*100',v:{n:V('Efficiency','%','η'),o:V('Useful energy output','J','Eout'),i:V('Total energy input','J','Ein',0,'100',1)}}]);
physTool('density-pressure-calculator',[
 {n:'Density',disp:'ρ = m / V',eq:'p=m/V',v:{p:V('Density','kg/m³','ρ'),m:V('Mass','kg','m'),V:V('Volume','m³','V',0,'0.5',1)}},
 {n:'Pressure',disp:'P = F / A',eq:'P=F/A',v:{P:V('Pressure','Pa','P'),F:V('Force','N','F'),A:V('Area','m²','A',0,'0.2',1)}},
 {n:'Pressure in a liquid',disp:'P = ρ × g × h',eq:'P=p*g*h',v:{P:V('Pressure','Pa','P'),p:V('Liquid density','kg/m³','ρ',0,'1000',1),g:V('Gravity','m/s²','g',G),h:V('Depth','m','h')}},
 {n:'Upthrust (Archimedes)',disp:'U = ρ × g × V',eq:'U=p*g*V',v:{U:V('Upthrust','N','U'),p:V('Fluid density','kg/m³','ρ',0,'1000',1),g:V('Gravity','m/s²','g',G),V:V('Volume submerged','m³','V')}}]);
physTool('ohms-law-calculator',[
 {n:'Ohm\'s law',disp:'V = I × R',eq:'V=I*R',v:{V:V('Voltage','V','V'),I:V('Current','A','I'),R:V('Resistance','Ω','R',0,'10',1)}},
 {n:'Electrical power',disp:'P = V × I',eq:'P=V*I',v:{P:V('Power','W','P'),V:V('Voltage','V','V'),I:V('Current','A','I')}},
 {n:'Power from current',disp:'P = I² × R',eq:'P=I^2*R',v:{P:V('Power','W','P'),I:V('Current','A','I'),R:V('Resistance','Ω','R')}},
 {n:'Power from voltage',disp:'P = V² / R',eq:'P=V^2/R',v:{P:V('Power','W','P'),V:V('Voltage','V','V'),R:V('Resistance','Ω','R',0,'10',1)}},
 {n:'Charge',disp:'Q = I × t',eq:'Q=I*t',v:{Q:V('Charge','C','Q'),I:V('Current','A','I'),t:V('Time','s','t')}},
 {n:'Electrical energy',disp:'E = V × I × t',eq:'E=V*I*t',v:{E:V('Energy','J','E'),V:V('Voltage','V','V'),I:V('Current','A','I'),t:V('Time','s','t')}},
 {n:'Resistors in series',disp:'R = R₁ + R₂',eq:'r=a+b',v:{r:V('Total resistance','Ω','R'),a:V('Resistor 1','Ω','R₁'),b:V('Resistor 2','Ω','R₂')}},
 {n:'Resistors in parallel',disp:'1 / R = 1 / R₁ + 1 / R₂',eq:'1/r=1/a+1/b',v:{r:V('Total resistance','Ω','R'),a:V('Resistor 1','Ω','R₁',0,'6',1),b:V('Resistor 2','Ω','R₂',0,'3',1)}}]);
physTool('wave-calculator',[
 {n:'Wave speed',disp:'v = f × λ',eq:'v=f*w',v:{v:V('Wave speed','m/s','v'),f:V('Frequency','Hz','f',0,'50',1),w:V('Wavelength','m','λ',0,'2',1)}},
 {n:'Frequency and period',disp:'f = 1 / T',eq:'f=1/T',v:{f:V('Frequency','Hz','f'),T:V('Period','s','T',0,'0.02',1)}}]);
physTool('heat-calculator',[
 {n:'Heat energy (temperature change)',disp:'Q = m × c × ΔT',eq:'Q=m*c*d',v:{Q:V('Heat energy','J','Q'),m:V('Mass','kg','m',0,'2',1),c:V('Specific heat capacity','J/(kg °C)','c',0,'4200',1),d:V('Temperature change','°C','ΔT')}},
 {n:'Heat energy (change of state)',disp:'Q = m × L',eq:'Q=m*l',v:{Q:V('Heat energy','J','Q'),m:V('Mass','kg','m',0,'0.5',1),l:V('Specific latent heat','J/kg','L',0,'334000',1)}}]);
physTool('gravitation-calculator',[
 {n:'Newton\'s law of gravitation',disp:'F = (G × m₁ × m₂) / r²',eq:'F=G*a*b/r^2',v:{F:V('Gravitational force','N','F'),G:V('Gravitational constant','N m²/kg²','G',[['6.674e-11','6.674 × 10⁻¹¹ (standard)']]),a:V('Mass 1','kg','m₁',0,'5.97e24',1),b:V('Mass 2','kg','m₂',0,'70',1),r:V('Distance between centres','m','r',0,'6.37e6',1)}},
 {n:'Gravitational field strength',disp:'g = (G × M) / r²',eq:'g=G*M/r^2',v:{g:V('Field strength','N/kg','g'),G:V('Gravitational constant','N m²/kg²','G',[['6.674e-11','6.674 × 10⁻¹¹ (standard)']]),M:V('Mass of the planet','kg','M',0,'5.97e24',1),r:V('Distance from the centre','m','r',0,'6.37e6',1)}}]);
physTool('lens-mirror-calculator',[
 {n:'Lens and mirror formula',disp:'1 / f = 1 / u + 1 / v',eq:'1/f=1/u+1/v',v:{f:V('Focal length','','f'),u:V('Object distance','','u',0,'30'),v:V('Image distance','','v',0,'60')}},
 {n:'Magnification',disp:'m = v / u',eq:'m=v/u',v:{m:V('Magnification','','m'),v:V('Image distance','','v',0,'60'),u:V('Object distance','','u',0,'30',1)}}],{hint:'Use the same unit (for example cm) for every distance. Real objects and real images count as positive distances.'});
physTool('simple-machines-calculator',[
 {n:'Mechanical advantage',disp:'MA = Load / Effort',eq:'a=l/e',v:{a:V('Mechanical advantage','','MA'),l:V('Load','N','Load',0,'400',1),e:V('Effort','N','Effort',0,'100',1)}},
 {n:'Velocity ratio',disp:'VR = (Effort distance) / (Load distance)',eq:'v=x/y',v:{v:V('Velocity ratio','','VR'),x:V('Distance moved by the effort','m','d(effort)',0,'4',1),y:V('Distance moved by the load','m','d(load)',0,'1',1)}},
 {n:'Efficiency',disp:'η = (MA / VR) × 100',eq:'n=(a/v)*100',v:{n:V('Efficiency','%','η'),a:V('Mechanical advantage','','MA'),v:V('Velocity ratio','','VR',0,'5',1)}}]);
// ================= SUVAT =================
const SVM={s:['Displacement','m','s'],u:['Initial velocity','m/s','u'],v:['Final velocity','m/s','v'],a:['Acceleration','m/s²','a'],t:['Time','s','t']};
const SV={s:{eq:'v=u+a*t',disp:'v = u + a × t'},v:{eq:'s=u*t+1/2*a*t^2',disp:'s = u × t + 1/2 × a × t²'},t:{eq:'v^2=u^2+2*a*s',disp:'v² = u² + 2 × a × s'},a:{eq:'s=(u+v)/2*t',disp:'s = (u + v) / 2 × t'},u:{eq:'s=v*t-1/2*a*t^2',disp:'s = v × t − 1/2 × a × t²'}};
mkTool('motion-calculator',{fields:()=>[['s','Displacement, s (m)','e.g. 100','opt'],['u','Initial velocity, u (m/s)','e.g. 0','opt'],['v','Final velocity, v (m/s)','e.g. 20','opt'],['a','Acceleration, a (m/s²)','e.g. 2','opt'],['t','Time, t (s)','e.g. 10','opt']],hint:'Fill in any THREE of the five boxes. Leave the other two empty: those are the ones that will be found. Use negative numbers for slowing down.',
 run:(h,fx)=>{const L=['s','u','v','a','t'],given=L.filter(l=>fx.has(l));if(!given.length)return null;for(const l of given)if(!fx.q(l))return 'Please enter numbers like 5, −2.5 or 1/2.';if(given.length<3)return null;
  if(given.length>3)return 'You filled in '+given.length+' boxes. Fill in exactly three and leave two empty: those are the ones to find.';
  const un=L.filter(l=>!given.includes(l)),known=Object.fromEntries(given.map(l=>[l,{q:fx.q(l),raw:fx.raw(l)}])),steps=[],res=[],check=[];let note='',two=0;
  for(const x of un){const y=un.find(z=>z!==x),r=pcalc(SV[y].eq,x,known,SVM,SV[y].disp,{unit:SVM[x][1],pos:x==='t'});if(typeof r==='string')return 'Could not find '+SVM[x][0].toLowerCase()+': '+r;
   steps.push('Finding '+SVM[x][0].toLowerCase()+' ('+x+'), using the equation that does not contain '+y+':',...r.steps);res.push(x+' = '+r.vals.map(fmtV).join(' or ')+' '+SVM[x][1]);check.push(...r.check);if(r.vals.length>1)two=1;if(r.note)note+=r.note+' '}
  if(two)note='Two answers are possible, for example when something passes the same point going up and then coming down. Use v = u + at to match each time with its velocity. '+note;return{text:res.join('     '),steps,check,note:note.trim()}}});
// ================= PROJECTILE =================
mkTool('projectile-motion-calculator',{cols:2,fields:()=>[['u','Launch speed (m/s)','e.g. 20'],['th','Launch angle (degrees)','e.g. 45'],['h0','Starting height (m, optional)','0','opt'],['g','Gravity','','sel',G]],
 run:(h,fx)=>{const u=fx.n('u'),th=fx.n('th'),g=fx.n('g'),h0=fx.has('h0')?fx.n('h0'):0;if(h0===null)return 'Please enter a number for the starting height, or leave it empty.';if(!(u>0))return 'The launch speed must be a positive number.';if(th<-90||th>90)return 'The angle must be between −90° and 90°.';if(h0<0)return 'The starting height cannot be negative.';
  const r=th*Math.PI/180,ux=u*Math.cos(r),uy=u*Math.sin(r),disc=uy*uy+2*g*h0,t=(uy+Math.sqrt(disc))/g,H=h0+(uy>0?uy*uy/(2*g):0),tH=Math.max(uy/g,0),R=ux*t,vy=uy-g*t,vf=Math.hypot(ux,vy),ang=Math.atan2(Math.abs(vy),ux)*180/Math.PI;
  const steps=['Split the launch speed into parts: ⟦uₓ = u cos θ = '+F(u)+' × cos '+F(th)+'° = '+F(ux)+'⟧ m/s and ⟦uᵧ = u sin θ = '+F(u)+' × sin '+F(th)+'° = '+F(uy)+'⟧ m/s','Time of flight (until it lands): ⟦t = (uᵧ + √(uᵧ² + 2gh₀)) / g⟧','Substitute: ⟦t = ('+F(uy)+' + √('+F(uy)+'² + 2 × '+g+' × '+F(h0)+')) / '+g+' = '+F(t)+'⟧ s','Range (horizontal distance): ⟦R = uₓ × t = '+F(ux)+' × '+F(t)+' = '+F(R)+'⟧ m',uy>0?'Maximum height: ⟦H = h₀ + uᵧ² / (2g) = '+F(H)+'⟧ m, reached after ⟦uᵧ / g = '+F(tH)+'⟧ s':'It is thrown level or downwards, so the highest point is the starting point.','Speed when it lands: ⟦√(uₓ² + (uᵧ − gt)²) = '+F(vf)+'⟧ m/s, at '+F(ang)+'° below the horizontal'];
  const f=x=>h0+x*Math.tan(r)-g*x*x/(2*ux*ux);return{text:'Range = '+F(R)+' m     Time of flight = '+F(t)+' s     Maximum height = '+F(H)+' m',steps,infoTitle:'All the results',info:[['Time of flight',F(t)+' s'],['Range',F(R)+' m'],['Maximum height',F(H)+' m'],['Time to reach maximum height',F(tH)+' s'],['Landing speed',F(vf)+' m/s'],['Landing angle',F(ang)+'° below horizontal']],note:'Air resistance is ignored.',
   plot:cv=>{const xs=ux>1e-9?Array.from({length:3},(_,i)=>R*i/2):[0,1];plot(cv,[{f}],[{x:0,y:h0,t:'start'},...(uy>0&&ux>1e-9?[{x:ux*tH,y:H,t:'highest ('+F(H,2)+' m)'}]:[]),{x:R,y:0,t:'lands ('+F(R,2)+' m)'}],{x0:-R*0.05,x1:R*1.05||1})}}}});
})();

const CE=(()=>{
const Q=M.Q,Q0=M.Q0,Q1=M.Q1,BI=BigInt;
const mk=q=>({q,f:q.val()}),mf=f=>({q:null,f});
const err=(m,inc)=>{const e=new Error(m);e.calc=1;if(inc)e.inc=1;return e};
const isZero=v=>v.q?v.q.z():v.f===0;
const add=(a,b,s)=>a.q&&b.q?mk(s<0?a.q.sub(b.q):a.q.add(b.q)):mf(s<0?a.f-b.f:a.f+b.f);
const mul=(a,b)=>a.q&&b.q?mk(a.q.mul(b.q)):mf(a.f*b.f);
const div=(a,b)=>{if(isZero(b))throw err('Cannot divide by zero');return a.q&&b.q?mk(a.q.div(b.q)):mf(a.f/b.f)};
const neg=a=>a.q?mk(a.q.neg()):mf(-a.f);
function isqrt(n){if(n<2n)return n;let x=BI(Math.floor(Math.sqrt(Number(n))));while(x*x>n)x--;while((x+1n)*(x+1n)<=n)x++;return x}
function pow(a,b){
 if(a.q&&b.q&&b.q.isInt()){const n=b.q.n<0n?-b.q.n:b.q.n;if(a.q.z()&&b.q.n<=0n){if(b.q.n===0n)return mk(Q1);throw err('Cannot divide by zero')}
  if(n<=3000n&&(String(a.q.n).length+String(a.q.d).length)*Number(n)<6000){let r=Q1;const base=a.q;for(let i=0n;i<n;i++)r=r.mul(base);return mk(b.q.n<0n?Q1.div(r):r)}}
 const r=Math.pow(a.f,b.f);if(Number.isNaN(r))throw err('The result is not a real number');if(!Number.isFinite(r))throw err('The number is too large');return mf(r)}
function sqrt(a){if(a.f<0||(a.q&&a.q.n<0n))throw err('Cannot take the square root of a negative number');
 if(a.q){const n=isqrt(a.q.n),d=isqrt(a.q.d);if(n*n===a.q.n&&d*d===a.q.d)return mk(new Q(n,d))}return mf(Math.sqrt(a.f))}
function fact(a){if(!a.q||!a.q.isInt()||a.q.n<0n)throw err('Factorial needs a whole number, 0 or more');if(a.q.n>400n)throw err('The number is too large');let r=1n;for(let i=2n;i<=a.q.n;i++)r*=i;return mk(new Q(r))}
// ---------- tokens ----------
function lex(src){const s=String(src).replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/[−–—]/g,'-').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\s+/g,'').toLowerCase();
 const t=s.match(/\d+\.?\d*|\.\d+|[a-z]+|[-+*/^()!%]|[^]/g)||[];for(const k of t)if(!/^(\d+\.?\d*|\.\d+|[a-z]+|[-+*/^()!%])$/.test(k))throw err('I can not read the symbol "'+k+'"');return t}
const FN=new Set(['sin','cos','tan','asin','acos','atan','ln','log','sqrt','abs','exp']),CONST=new Set(['pi','e','ans','mem']);
function evaluate(src,o){o=o||{};const T=lex(src);if(!T.length)throw err('Type a calculation',1);if(T.length>400)throw err('That expression is too long');let i=0;const deg=!!o.deg;
 const end=()=>err('The calculation is not finished',1);
 const peek=()=>T[i],isStart=t=>t!==undefined&&(t==='('||FN.has(t)||CONST.has(t)||/^[\d.]/.test(t));
 function expr(){let l=term();while(peek()==='+'||peek()==='-'){const op=T[i++];const r=term();let rv=r.v;if(r.pct)rv=mul(l.v,r.v);l={v:add(l.v,rv,op==='-'?-1:1),pct:false}}return l}
 function term(){let l=unary(),n=1;for(;;){const t=peek();if(t==='*'||t==='/'){i++;const r=unary();l={v:t==='*'?mul(l.v,r.v):div(l.v,r.v),pct:false};n++}else if(t==='('||FN.has(t)||CONST.has(t)){const r=unary();l={v:mul(l.v,r.v),pct:false};n++}else break}return l}
 function unary(){if(peek()==='-'){i++;const r=unary();return{v:neg(r.v),pct:r.pct}}if(peek()==='+'){i++;return unary()}return power()}
 function power(){const b=post();if(peek()==='^'){i++;const e=unary();return{v:pow(b.v,e.v),pct:false}}return b}
 function post(){let p=primary();while(peek()==='!'||peek()==='%'){if(T[i++]==='!')p={v:fact(p.v),pct:false};else p={v:div(p.v,mk(new Q(100n))),pct:true}}return p}
 function primary(){const t=T[i++];if(t===undefined)throw end();
  if(/^\d|^\./.test(t)){const q=M.qIn(t);if(!q)throw err('Check the number "'+t+'"');return{v:mk(q),pct:false}}
  if(t==='('){const r=expr();if(peek()!==')'){if(peek()===undefined)throw end();throw err('Check the brackets')}i++;return{v:r.v,pct:false}}
  if(t==='pi')return{v:mf(Math.PI),pct:false};if(t==='e')return{v:mf(Math.E),pct:false};
  if(t==='ans'){if(!o.ans)throw err('There is no previous answer yet');return{v:o.ans,pct:false}}
  if(t==='mem'){if(!o.mem)throw err('Memory is empty');return{v:o.mem,pct:false}}
  if(FN.has(t)){let a;if(peek()==='('){i++;a=expr().v;if(peek()!==')'){if(peek()===undefined)throw end();throw err('Check the brackets')}i++}else{if(peek()===undefined)throw end();a=unary().v}return{v:fn(t,a),pct:false}}
  if(t===')')throw err('Check the brackets');if(/^[*/^!%]$/.test(t))throw err('A number is needed before "'+t+'"');throw err('I do not know "'+t+'"')}
 const rad=x=>deg?x*Math.PI/180:x,outA=x=>deg?x*180/Math.PI:x,cl=x=>Math.abs(x)<1e-14?0:x;
 function fn(n,a){const x=a.f;switch(n){
  case'sin':return mf(cl(Math.sin(rad(x))));case'cos':return mf(cl(Math.cos(rad(x))));
  case'tan':if(deg&&Math.abs(((x%180)+180)%180-90)<1e-12)throw err('Tangent is undefined at this angle');return mf(cl(Math.tan(rad(x))));
  case'asin':if(x<-1||x>1)throw err('Inverse sine needs a number from −1 to 1');return mf(cl(outA(Math.asin(x))));case'acos':if(x<-1||x>1)throw err('Inverse cosine needs a number from −1 to 1');return mf(cl(outA(Math.acos(x))));case'atan':return mf(cl(outA(Math.atan(x))));
  case'ln':if(!(x>0))throw err('Logarithms need a number above 0');if(a.q&&a.q.isOne())return mk(Q0);return mf(Math.log(x));
  case'log':if(!(x>0))throw err('Logarithms need a number above 0');{const r=Math.log10(x);return Number.isInteger(Math.round(r*1e9)/1e9)&&Math.abs(r-Math.round(r))<1e-12?mk(new Q(BI(Math.round(r)))):mf(r)}
  case'sqrt':return sqrt(a);case'abs':return a.q?mk(a.q.abs()):mf(Math.abs(x));case'exp':{const r=Math.exp(x);if(!Number.isFinite(r))throw err('The number is too large');return mf(r)}}}
 const r=expr();if(i<T.length){if(T[i]===')')throw err('Check the brackets');throw err('Check the calculation near "'+T[i]+'"')}
 return fmt(r.v)}
const SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=s=>String(s).replace(/-/g,'⁻').replace(/\d/g,d=>SUPD[d]);
function fnum(x){if(x===0||Object.is(x,-0))return '0';const a=Math.abs(x);if(a>=1e15||a<1e-6){const[m,e]=x.toExponential(11).split('e');return m.replace(/\.?0+$/,'').replace('-','−')+' × 10'+sup(String(+e))}return String(+x.toPrecision(12)).replace('-','−')}
function fmt(v){let text,frac=null,plain;
 if(v.q){const q=v.q;if(q.isInt()){const s=q.n.toString(),ng=s[0]==='-',d=ng?s.slice(1):s;if(d.length>20){text=(ng?'−':'')+(d[0]+'.'+d.slice(1,12)).replace(/\.?0+$/,'')+' × 10'+sup(d.length-1);plain='ans'}else{text=(ng?'−':'')+d;plain=s}}
  else{text=fnum(q.val());plain=/×/.test(text)?'ans':String(+q.val().toPrecision(12));if(q.d<=1000000n)frac=(q.n<0n?'−':'')+(q.n<0n?-q.n:q.n)+'/'+q.d}}
 else{text=fnum(v.f);plain=/×/.test(text)?'ans':String(+v.f.toPrecision(12))}
 return{v,text,frac,plain}}
return{evaluate,fmt}})();
if(typeof module!=='undefined')module.exports=CE;

(()=>{
const{esc,sub,clear,textInit}=TX.H;
let DEG=true,ANS=null,MEM=null,fresh=false;try{DEG=ls.get('calcdeg')!=='rad'}catch(e){}
const B=(l,t,v,c)=>'<button type="button" class="'+(c||'')+'" data-'+t+'="'+v+'" aria-label="'+(l==='⌫'?'Backspace':l.replace(/<[^>]+>/g,''))+'">'+l+'</button>';
const num=['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','+'];
const numPad=()=>num.map(k=>k==='='?B('=','a','eq','eq'):'÷×−+'.includes(k)?B(k,'k',k,'op'):B(k,'k',k)).join('');
const basicPad='<div class="kp calc c4">'+B('AC','a','ac','op')+B('⌫','k','⌫','op')+B('%','k','%','op')+B('÷','k','÷','op')+['7','8','9'].map(k=>B(k,'k',k)).join('')+B('×','k','×','op')+['4','5','6'].map(k=>B(k,'k',k)).join('')+B('−','k','−','op')+['1','2','3'].map(k=>B(k,'k',k)).join('')+B('+','k','+','op')+B('±','a','neg','op')+B('0','k','0')+B('.','k','.')+B('=','a','eq','eq')+'</div>';
const sciPad='<div class="kp calc c5">'+B('<span id="degbtn">'+(DEG?'Deg':'Rad')+'</span>','a','deg','fn')+B('sin','k','sin(','fn')+B('cos','k','cos(','fn')+B('tan','k','tan(','fn')+B('AC','a','ac','op')
 +B('sin⁻¹','k','asin(','fn')+B('cos⁻¹','k','acos(','fn')+B('tan⁻¹','k','atan(','fn')+B('ln','k','ln(','fn')+B('log','k','log(','fn')
 +B('π','k','π','fn')+B('e','k','e','fn')+B('x²','k','^2','fn')+B('xʸ','k','^','fn')+B('√','k','√(','fn')
 +B('(','k','(','fn')+B(')','k',')','fn')+B('n!','k','!','fn')+B('%','k','%','fn')+B('⌫','k','⌫','op')+'</div><div class="kp calc c4">'
 +B('MC','a','mc','mem')+B('MR','a','mr','mem')+B('M+','a','mp','mem')+B('M−','a','mm','mem')+B('7','k','7')+B('8','k','8')+B('9','k','9')+B('÷','k','÷','op')+B('4','k','4')+B('5','k','5')+B('6','k','6')+B('×','k','×','op')+B('1','k','1')+B('2','k','2')+B('3','k','3')+B('−','k','−','op')+B('Ans','k','ans','fn')+B('0','k','0')+B('.','k','.')+B('+','k','+','op')+B('±','a','neg','op')+B('','k','','hide')+B('','k','','hide')+B('=','a','eq','eq')+'</div>';
const ui=(pad,ph)=>'<div class="field"><label for="q">Calculation</label><input id="q" type="text" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+ph+'"></div>'+pad+'<div class="hint" id="mem"></div><div class="hint">You can also type with your keyboard. Percent works like a phone calculator: 200 + 10% = 220.</div>';
const hist=()=>{try{return JSON.parse(ls.get('calchist')||'[]')}catch(e){return[]}};
function drawHist(){const h=hist(),w=$('#work');if(!w)return;w.innerHTML=h.length?'<div class="hist-box"><div class="hh"><b>History</b><button type="button" class="link" data-a="hclear">Clear</button></div>'+h.map((x,i)=>'<button type="button" class="hi" data-a="hist" data-i="'+i+'"><span>'+esc(x[0])+'</span><b>= '+esc(x[1])+'</b></button>').join('')+'</div>':''}
function show(r){setResult('<span class="ans">'+esc(r.text)+'</span>'+(r.frac?sub('As a fraction: '+r.frac):''))}
function evalNow(q,tolerant){try{const r=CE.evaluate(q,{deg:DEG,ans:ANS,mem:MEM});return r}catch(e){if(e.inc&&tolerant)return null;if(e.calc){const x=new Error(e.message);x.calc=1;x.inc=e.inc;throw x}throw e}}
function run(){const q=$('#q').value.trim();if(!q)return clear();try{const r=evalNow(q,true);if(r)show(r);else setResult('<small>Result</small><strong>—</strong>')}catch(e){setResult('<span class="ans plain">'+esc(e.calc?e.message:'Check the calculation')+'</span>')}}
function commit(){const i=$('#q'),q=i.value.trim();if(!q)return;try{const r=evalNow(q,false);ANS=r.v;show(r);const h=hist();h.unshift([q,r.text]);ls.set('calchist',JSON.stringify(h.slice(0,10)));drawHist();i.value=r.plain;fresh=true}catch(e){setResult('<span class="ans plain">'+esc(e.calc?e.message:'Check the calculation')+'</span>')}}
function memDraw(){const m=$('#mem');if(m)m.textContent=MEM?'Memory: '+CE.fmt(MEM).text:''}
function act(a,b){const i=$('#q');
 if(a==='eq')return commit();
 if(a==='ac'){i.value='';fresh=false;return run()}
 if(a==='neg'){const v=i.value;i.value=/^[−-]/.test(v)?v.replace(/^[−-]/,''):'−'+v;return run()}
 if(a==='deg'){DEG=!DEG;try{ls.set('calcdeg',DEG?'deg':'rad')}catch(e){}$('#degbtn').textContent=DEG?'Deg':'Rad';return run()}
 if(a==='mc'){MEM=null;return memDraw()}
 if(a==='mr'){fresh=false;i.setRangeText('mem',i.selectionStart??i.value.length,i.selectionEnd??i.value.length,'end');return run()}
 if(a==='mp'||a==='mm'){try{const r=evalNow(i.value.trim()||'0',false),cur=MEM||{q:M.Q0,f:0};MEM=a==='mp'?(cur.q&&r.v.q?{q:cur.q.add(r.v.q),f:cur.q.add(r.v.q).val()}:{q:null,f:cur.f+r.v.f}):(cur.q&&r.v.q?{q:cur.q.sub(r.v.q),f:cur.q.sub(r.v.q).val()}:{q:null,f:cur.f-r.v.f});memDraw()}catch(e){setResult('<span class="ans plain">'+esc(e.calc?e.message:'Check the calculation')+'</span>')}return}
 if(a==='hclear'){ls.set('calchist','[]');return drawHist()}
 if(a==='hist'){const x=hist()[+b.dataset.i];if(x){i.value=x[0];fresh=false;run()}}}
function init(form){drawHist();memDraw();
 form.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){act(b.dataset.a,b);return}const k=e.target.closest('.kp [data-k]');if(k&&fresh){fresh=false;if(/^([0-9.(]|sin|cos|tan|asin|acos|atan|ln|log|√|π|e$|ans)/.test(k.dataset.k))$('#q').value=''}},true);
 form.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='q'){e.preventDefault();commit()}});
 form.addEventListener('input',e=>{if(e.target.id==='q')fresh=false});textInit()}
SOLVERS['basic-calculator']={ui:ui(basicPad,'e.g. 12.5 × (3 + 4)'),init,run};
SOLVERS['scientific-calculator']={ui:ui(sciPad,'e.g. sin(30) + √(16) × 2^3'),init,run};
})();

const CONTACT='hello@phademy.com';
const lsGet=k=>{try{return JSON.parse(ls.get(k)||'[]')}catch(e){return[]}};
function favInit(slug,t){const r=lsGet('recent').filter(x=>x!==slug);r.unshift(slug);ls.set('recent',JSON.stringify(r.slice(0,8)));
 const d=$('#tool-desc');if(!d)return;const b=document.createElement('button');b.type='button';b.className='favbtn';
 const draw=()=>{const on=lsGet('fav').includes(slug);b.textContent=on?'★ Saved to favourites':'☆ Save to favourites';b.setAttribute('aria-pressed',on)};
 b.onclick=()=>{let f=lsGet('fav');f=f.includes(slug)?f.filter(x=>x!==slug):[slug,...f];ls.set('fav',JSON.stringify(f));draw()};draw();d.insertAdjacentElement('afterend',b)}
function homeMine(){const g=$('#tool-grid');if(!g)return;const s=g.closest('.section');if(!s)return;const fav=lsGet('fav');
 const sec=(title,ids)=>{const a=ids.map(i=>TOOLS.find(t=>t.id===i)).filter(Boolean);return a.length?'<section class="section mine"><div class="container"><div class="section-head"><div><h2>'+title+'</h2></div></div><div class="grid">'+a.map(card).join('')+'</div></div></section>':''};
 const h=sec('★ Your favourites',fav)+sec('Recently used',lsGet('recent').filter(x=>!fav.includes(x)).slice(0,6));if(h)s.insertAdjacentHTML('beforebegin',h)}
function pwaInit(){let ev=null;try{if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
 const box=document.querySelector('#menu .container');
 if(box){box.insertAdjacentHTML('afterbegin','<div class="inst"><button type="button" id="installbtn" hidden>📲 Install the Phademy app</button><p id="iosnote" class="hint" hidden>To install on iPhone: tap the Share button, then “Add to Home Screen”.</p></div>');
  const ib=$('#installbtn');ib.onclick=async()=>{if(!ev)return;ev.prompt();try{await ev.userChoice}catch(e){}ev=null;ib.hidden=true};
  const sa=matchMedia('(display-mode:standalone)').matches||navigator.standalone;if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!sa)$('#iosnote').hidden=false}
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;const ib=$('#installbtn');if(ib)ib.hidden=false});window.addEventListener('appinstalled',()=>track('app_installed'));homeMine();popularRow();consentInit()}

function consentInit(){const c=ls.get('consent');
 const ban=()=>{if($('#cbanner'))return;const d=document.createElement('div');d.id='cbanner';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookie choices');
  d.innerHTML='<p>We use cookies to understand how Phademy is used and to improve it. You can accept or decline. <a href="privacy.html">Privacy Policy</a></p><div class="cb"><button type="button" id="cno">Decline</button><button type="button" id="cyes">Accept</button></div>';document.body.appendChild(d);
  const set=v=>{ls.set('consent',v);try{window.gtag&&gtag('consent','update',{analytics_storage:v==='yes'?'granted':'denied'})}catch(x){}d.remove()};$('#cyes').onclick=()=>set('yes');$('#cno').onclick=()=>set('no')};
 const f=document.querySelector('footer');if(f&&!$('#cookie-settings')){const a=document.createElement('a');a.href='#';a.id='cookie-settings';a.textContent='Cookie settings';a.onclick=ev=>{ev.preventDefault();ban()};const L=f.querySelector('a[href="terms.html"]');(L?L.parentNode:f).appendChild(a)}
 if(!c)ban()}
function popularRow(){const ch=$('#chips');if(!ch||$('.poprow'))return;const L=[['basic-calculator','🧮 Basic'],['scientific-calculator','π Scientific'],['percentage-calculator','% Percentage'],['bmi-calculator','BMI'],['age-calculator','Age'],['quadratic-equation-calculator','x² Quadratic'],['algebra-solver','ƒ Algebra solver'],['unit-converter','Unit converter']].filter(x=>TOOLS.some(t=>t.id===x[0]));
 ch.insertAdjacentHTML('beforebegin','<div class="poprow"><span>Popular:</span>'+L.map(x=>'<a class="chip" href="'+x[0]+'.html">'+x[1]+'</a>').join('')+'</div>')}

/*EXT-START*/
/* Phademy extension core: shared helpers for the calculators added in batches 1-7. */
TX.X=(()=>{
const H=TX.H,esc=H.esc,FMT=H.F;
const $q=s=>document.querySelector(s);
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹',SUBS='₀₁₂₃₄₅₆₇₈₉';
const sup=s=>String(s).replace(/-/g,'⁻').replace(/\d/g,d=>SUPS[d]);
const sub=s=>String(s).replace(/\d/g,d=>SUBS[d]);
const neg=s=>String(s).replace('-','−');
/* general number format with significant figures and × 10ⁿ for very large or small values */
const G=(x,sf=4)=>{if(x===null||x===undefined||Number.isNaN(x))return '—';if(!isFinite(x))return x>0?'∞':'−∞';if(x===0)return '0';
 const a=Math.abs(x);if(a>=1e7||a<1e-3){const[m,e]=x.toExponential(sf-1).split('e');return neg(String(+m))+' × 10'+sup(+e)}
 return neg((+x.toPrecision(sf)).toLocaleString('en-US',{maximumFractionDigits:12}))};
const D=(x,d=2)=>FMT(x,d);
const pc=(x,d=2)=>FMT(x*100,d)+'%';
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const frac=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):n+'/'+d};
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const list=s=>{const t=String(s).split(/[\s,;]+/).filter(Boolean);if(!t.length)return null;const o=[];for(const k of t){const q=M.qIn(k.replace(/−/g,'-'));if(!q)return null;o.push(q.val())}return o};
const niceStep=r=>{const p=Math.pow(10,Math.floor(Math.log10(r))),n=r/p;return(n<1.5?1:n<3?2:n<7?5:10)*p};
const lnFact=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s};
/* canvas set-up that matches the site's own graphs */
const cvs=(cv,ratio=.62)=>{const dpr=Math.min(window.devicePixelRatio||1,2),W=Math.max((cv.parentNode.clientWidth||320)-2,260),Hh=Math.round(W*ratio);
 cv.hidden=false;cv.style.height=Hh+'px';cv.width=W*dpr;cv.height=Hh*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
 const P={text:css('--text'),muted:css('--muted'),line:css('--line'),brand:css('--brand'),teal:css('--teal'),accent:css('--accent'),red:css('--red'),surface:css('--surface'),soft:css('--surface2')};
 g.fillStyle=P.surface;g.fillRect(0,0,W,Hh);g.font='13px Lato,system-ui,sans-serif';return{g,W,H:Hh,P}};
const tx=(g,s,x,y,o)=>{o=o||{};g.save();g.fillStyle=o.c||g.fillStyle;g.font=(o.w||'700')+' '+(o.s||13)+'px Lato,system-ui,sans-serif';g.textAlign=o.a||'center';g.textBaseline=o.b||'alphabetic';g.fillText(s,x,y);g.restore()};
const line=(g,x1,y1,x2,y2,c,w,dash)=>{g.save();g.strokeStyle=c;g.lineWidth=w||1.5;if(dash)g.setLineDash(dash);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore()};
const dot=(g,x,y,r,c)=>{g.save();g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()};
/* simple bar chart: o.v values, o.l labels, o.hl(i) highlight */
const bars=(cv,o)=>{const{g,W,H:Hh,P}=cvs(cv,o.ratio||.6),L=46,R=12,T=26,B=36,w=W-L-R,h=Hh-T-B,n=o.v.length,mx=Math.max(...o.v,1e-12)*1.12,st=niceStep(mx/4);
 g.font='11px Lato,sans-serif';for(let y=0;y<=mx+1e-12;y+=st){const py=T+h-y/mx*h;line(g,L,py,W-R,py,P.line,1);tx(g,o.fmt?o.fmt(y):G(y,3),L-6,py+4,{c:P.muted,a:'right',s:11,w:'400'})}
 const bw=w/n;for(let i=0;i<n;i++){const bh=o.v[i]/mx*h;g.fillStyle=(o.hl&&o.hl(i))?P.accent:P.teal;g.fillRect(L+i*bw+bw*.1,T+h-bh,bw*.8,bh)}
 const step=Math.max(1,Math.ceil(n/Math.max(1,Math.floor(w/36))));for(let i=0;i<n;i+=step)tx(g,String(o.l[i]),L+i*bw+bw/2,Hh-B+16,{c:P.text,s:11});
 if(o.title)tx(g,o.title,W/2,16,{c:P.text,s:12});if(o.xl)tx(g,o.xl,W/2,Hh-6,{c:P.muted,s:11,w:'400'});line(g,L,T+h,W-R,T+h,P.text,1.2)};
/* result cards and tables injected around the standard output */
const cards=a=>'<div class="xcards">'+a.map(c=>'<div class="xcard'+(c[3]?' hl':'')+'"><small>'+esc(c[0])+'</small><b>'+(c[2]==='h'?c[1]:esc(c[1]))+'</b></div>').join('')+'</div>';
const table=(head,rows,o)=>{o=o||{};return '<div class="xtbl"><table><thead><tr>'+head.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>'<tr'+(o.hl&&o.hl(i)?' class="hl"':'')+'>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody>'+(o.foot?'<tfoot><tr>'+o.foot.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr></tfoot>':'')+'</table></div>'};
const newCv=after=>{const c=document.createElement('canvas');c.className='xcv';after.insertAdjacentElement('afterend',c);return c};
/* fin(r, {cards, tbl, draw, draw2}) attaches visual extras to a result object returned by run() */
const fin=(r,o)=>{o=o||{};r.plot=cv=>{const w=$q('#work');let anchor=null;
  if(o.draw){w.prepend(cv);o.draw(cv);anchor=cv}else cv.remove();
  if(o.draw2){const c2=newCv(anchor||w.firstChild||w);if(!anchor)w.prepend(c2);o.draw2(c2);anchor=c2}
  const pre=document.createElement('div');pre.innerHTML=(o.cards?cards(o.cards):'')+(o.tbl||'');w.prepend(pre)};return r};
const ELS='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
const ELN='Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson'.split(' ');
return{css,sup,sub,neg,G,D,pc,gcd,frac,rad,deg,list,niceStep,lnFact,cvs,tx,line,dot,bars,cards,table,fin,ELS,ELN,FMT,esc,mkTool:H.mkTool,plot:H.plot,domain:H.domain}})();

/* Chemistry core (shared): atomic masses, formula parser, equation parser and automatic balancer. */
TX.C=(()=>{const X=TX.X,ELS=X.ELS;
/* IUPAC standard atomic weights (rounded); for elements with no stable isotope, the mass number of the longest-lived isotope */
const AW=[1.008,4.0026,6.94,9.0122,10.81,12.011,14.007,15.999,18.998,20.180,22.990,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,69.723,72.630,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,92.906,95.95,98,101.07,102.91,106.42,107.87,112.41,114.82,118.71,121.76,127.60,126.90,131.29,132.91,137.33,138.91,140.12,140.91,144.24,145,150.36,151.96,157.25,158.93,162.50,164.93,167.26,168.93,173.05,174.97,178.49,180.95,183.84,186.21,190.23,192.22,195.08,196.97,200.59,204.38,207.2,208.98,209,210,222,223,226,227,232.04,231.04,238.03,237,244,243,247,247,251,252,257,258,259,266,267,268,269,270,277,278,281,282,285,286,289,290,293,294,294];
const MASS={};ELS.forEach((e,i)=>MASS[e]=AW[i]);
const NA=6.02214076e23,R=8.314462618,ATM=101325;
const norm=s=>String(s).replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-8320)).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,'').replace(/\s+/g,'');
/* parse a chemical formula such as Ca(OH)2, Al2(SO4)3 or CuSO4·5H2O. Returns {counts, mass, name} or {err} */
const parse=raw=>{let s=norm(raw);if(!s)return{err:'Enter a chemical formula, such as H2O or Ca(OH)2.'};
 const parts=s.split(/[·•*.]/),counts={};
 for(const part of parts){let k=0,mult=1;const m=part.match(/^(\d+)/);if(m){mult=+m[1];k=m[1].length}
  const st=[{}];let i=k;
  while(i<part.length){const c=part[i];
   if(c==='('||c==='['){st.push({});i++}
   else if(c===')'||c===']'){if(st.length<2)return{err:'The brackets in "'+raw+'" do not match.'};const top=st.pop();i++;let d='';while(i<part.length&&/\d/.test(part[i]))d+=part[i++];const f=d?+d:1,cur=st[st.length-1];for(const e in top)cur[e]=(cur[e]||0)+top[e]*f}
   else if(/[A-Z]/.test(c)){let e=c;i++;if(i<part.length&&/[a-z]/.test(part[i]))e+=part[i++];if(!(e in MASS))return{err:'"'+e+'" is not a known element symbol. Element symbols start with a capital letter (Co is cobalt, CO is carbon and oxygen).'};let d='';while(i<part.length&&/\d/.test(part[i]))d+=part[i++];const cur=st[st.length-1];cur[e]=(cur[e]||0)+(d?+d:1)}
   else return{err:'Unexpected character "'+c+'" in "'+raw+'". Use element symbols, numbers and brackets only.'}}
  if(st.length!==1)return{err:'The brackets in "'+raw+'" do not match.'};
  for(const e in st[0])counts[e]=(counts[e]||0)+st[0][e]*mult}
 if(!Object.keys(counts).length)return{err:'No elements found in "'+raw+'".'};
 let mass=0;for(const e in counts)mass+=counts[e]*MASS[e];return{counts,mass,src:s}};
/* nicer display of a formula with subscripts */
const disp=s=>String(s).replace(/(?<=[A-Za-z)\]])(\d+)/g,m=>X.sub(m));
/* accept either a formula or a plain number as molar mass */
const molar=raw=>{const t=String(raw).trim();if(/^[0-9.]+(e[-+]?\d+)?$/i.test(t)){const v=parseFloat(t);return v>0?{M:v,name:G(v)+' g/mol',counts:null}:{err:'The molar mass must be a positive number.'}}
 const p=parse(t);if(p.err)return p;return{M:p.mass,name:disp(t),counts:p.counts,formula:t}};
const G=X.G;
/* ---------- rational helpers (BigInt) for the balancer ---------- */
const bg=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const fr=(n,d=1n)=>{if(d<0n){n=-n;d=-d}const g=bg(n,d)||1n;return[n/g,d/g]};
const fadd=(a,b)=>fr(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),fmul=(a,b)=>fr(a[0]*b[0],a[1]*b[1]),fdiv=(a,b)=>fr(a[0]*b[1],a[1]*b[0]),fneg=a=>[-a[0],a[1]];
/* balance: L and R are arrays of {counts}. Returns {co:[...integers]} or {err} */
const balance=(L,R)=>{const sp=[...L,...R],els=[...new Set(sp.flatMap(s=>Object.keys(s.counts)))],n=sp.length;
 const A=els.map(e=>sp.map((s,j)=>fr(BigInt((j<L.length?1:-1)*(s.counts[e]||0)))));let row=0;const piv=[];
 for(let c=0;c<n&&row<A.length;c++){let p=-1;for(let r=row;r<A.length;r++)if(A[r][c][0]!==0n){p=r;break}if(p<0)continue;[A[row],A[p]]=[A[p],A[row]];const d=A[row][c];A[row]=A[row].map(x=>fdiv(x,d));
  for(let r=0;r<A.length;r++)if(r!==row&&A[r][c][0]!==0n){const f=A[r][c];A[r]=A[r].map((x,k)=>fadd(x,fneg(fmul(f,A[row][k]))))}piv.push(c);row++}
 const free=[...Array(n).keys()].filter(c=>!piv.includes(c));
 if(free.length===0)return{err:'These substances cannot be balanced: no combination of coefficients conserves every atom. Check the formulas.'};
 if(free.length>1)return{err:'This equation has more than one way to balance (it may combine several reactions). Try splitting it into separate reactions.'};
 const f=free[0],x=Array(n).fill(null);x[f]=fr(1n);piv.forEach((c,r)=>{x[c]=fneg(A[r][f])});
 let l=1n;x.forEach(v=>{l=l/bg(l,v[1])*v[1]});let ints=x.map(v=>v[0]*(l/v[1]));const g=ints.reduce((a,b)=>bg(a,b),0n)||1n;ints=ints.map(v=>v/g);
 if(ints.every(v=>v<0n))ints=ints.map(v=>-v);if(ints.some(v=>v<=0n))return{err:'No balanced version with all-positive coefficients exists for these substances. Check which side each substance belongs on.'};
 return{co:ints.map(Number)}};
/* parse an equation: "2H2 + O2 -> 2H2O". Returns {L,R,balanced,orig} or {err} */
const parseEq=raw=>{let s=String(raw).replace(/[⟶→⇒⟹]|=>|->|⇌|<->|<=>/g,'=').replace(/−/g,'-');const sides=s.split('=');if(sides.length!==2||!sides[0].trim()||!sides[1].trim())return{err:'Write the reaction with an arrow, for example: H2 + O2 -> H2O'};
 const side=t=>{const out=[];for(let term of t.split(/\s\+\s|\+(?=\s*\d*[A-Z(\[])/)){term=term.trim();if(!term)continue;let st='';const m=term.match(/\((s|l|g|aq)\)$/i);if(m){st=m[1].toLowerCase();term=term.slice(0,-m[0].length)}
   const c=term.match(/^(\d+)\s*(?=[A-Z(\[])/);let co=1,hasCo=false;if(c){co=+c[1];hasCo=true;term=term.slice(c[0].length)}const p=parse(term);if(p.err)return{err:p.err};out.push({co,hasCo,f:term,st,counts:p.counts,mass:p.mass})}return{list:out}};
 const l=side(sides[0]),r=side(sides[1]);if(l.err)return l;if(r.err)return r;if(!l.list.length||!r.list.length)return{err:'Both sides of the reaction need at least one substance.'};
 const tot=(a,k)=>{const t={};a.forEach(x=>{for(const e in x.counts)t[e]=(t[e]||0)+x.counts[e]*x[k]});return t};
 const bal=a=>{const x=tot(l.list,'co'),y=tot(r.list,'co'),es=new Set([...Object.keys(x),...Object.keys(y)]);return[...es].every(e=>(x[e]||0)===(y[e]||0))};
 const wasBalanced=bal(l.list),given=[...l.list,...r.list].some(x=>x.hasCo);let auto=false;
 if(!wasBalanced){const b=balance(l.list,r.list);if(b.err)return b;[...l.list,...r.list].forEach((x,i)=>x.co=b.co[i]);auto=true}
 return{L:l.list,R:r.list,auto,givenCo:given,wasBalanced}};
const eqText=e=>{const t=a=>a.map(x=>(x.co>1?x.co+' ':'')+disp(x.f)+(x.st?'('+x.st+')':'')).join(' + ');return t(e.L)+' → '+t(e.R)};
const UNITS=[['g','grams (g)'],['mol','moles (mol)'],['kg','kilograms (kg)'],['mg','milligrams (mg)'],['L','litres of gas'],['mL','millilitres of gas']];
const toMol=(v,u,M,vm)=>u==='mol'?v:u==='g'?v/M:u==='kg'?v*1000/M:u==='mg'?v/1000/M:u==='L'?v/vm:u==='mL'?v/1000/vm:NaN;
const key=s=>String(s).replace(/\s+/g,'').replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-8320)).replace(/\((s|l|g|aq)\)$/i,'');
const findSp=(e,raw)=>{const all=[...e.L.map(x=>({...x,role:'Reactant'})),...e.R.map(x=>({...x,role:'Product'}))],ks=key(raw);let r=all.find(x=>key(x.f)===ks);if(!r){const p=parse(raw);if(!p.err)r=all.find(x=>JSON.stringify(Object.entries(x.counts).sort())===JSON.stringify(Object.entries(p.counts).sort()))}return{all,ref:r}};
return{AW,MASS,NA,R,ATM,parse,disp,molar,balance,parseEq,eqText,UNITS,toMol,key,findSp}})();

/* ================= TRIGONOMETRY CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,rad,deg,cvs,tx,line,dot,fin,mkTool}=X;
const A_=v=>D(v,3)+'°',Z=v=>Math.abs(v)<1e-12?0:v,sin=Math.sin,cos=Math.cos,tan=Math.tan;
const piStr=d=>{if(Math.abs(d-Math.round(d))>1e-9)return G(rad(d),5);d=Math.round(d);if(!d)return '0';const s=d<0?'−':'';d=Math.abs(d);const g=X.gcd(d,180),n=d/g,m=180/g,t=(n===1?'':n)+'π';return s+(m===1?t:t+'/'+m)};
const SP={0:['0','1','0'],30:['1/2','√3/2','√3/3'],45:['√2/2','√2/2','1'],60:['√3/2','1/2','√3'],90:['1','0','undefined']};
const refAng=t=>t<=90?t:t<=180?180-t:t<=270?t-180:360-t;
const exactOf=t=>{const r=refAng(t),k=[0,30,45,60,90].find(v=>Math.abs(v-r)<1e-9);if(k===undefined)return null;
 const S=sin(rad(t)),C=cos(rad(t)),sn=Math.abs(S)<1e-12?'':S<0?'−':'',cn=Math.abs(C)<1e-12?'':C<0?'−':'',e=SP[k];
 return[e[0]==='0'?'0':sn+e[0],e[1]==='0'?'0':cn+e[1],(e[2]==='undefined'||Math.abs(C)<1e-12)?'undefined':(e[2]==='0'?'0':(S*C<0?'−':'')+e[2])]};
/* triangle picture. pts = [A,B,C] in maths coordinates */
const drawTri=(cv,pts,o)=>{const{g,W,H,P}=cvs(cv,.68),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),pad=46,
 sc=Math.min((W-2*pad)/((x1-x0)||1),(H-2*pad)/((y1-y0)||1)),ox=(W-(x1-x0)*sc)/2,oy=(H-(y1-y0)*sc)/2,Q=pts.map(p=>[ox+(p[0]-x0)*sc,H-oy-(p[1]-y0)*sc]),
 cx=(Q[0][0]+Q[1][0]+Q[2][0])/3,cy=(Q[0][1]+Q[1][1]+Q[2][1])/3,unit=(dx,dy)=>{const l=Math.hypot(dx,dy)||1;return[dx/l,dy/l]};
 g.beginPath();g.moveTo(...Q[0]);g.lineTo(...Q[1]);g.lineTo(...Q[2]);g.closePath();g.fillStyle=P.teal+'22';g.fill();g.strokeStyle=P.teal;g.lineWidth=2.5;g.lineJoin='round';g.stroke();
 const nm=o.names||['A','B','C'];
 Q.forEach((q,i)=>{const[ux,uy]=unit(q[0]-cx,q[1]-cy);tx(g,nm[i],q[0]+ux*15,q[1]+uy*15+5,{c:P.text,s:15});
  if(o.angles&&o.angles[i]){const[ix,iy]=unit(cx-q[0],cy-q[1]);tx(g,o.angles[i],q[0]+ix*(o.right===i?30:44),q[1]+iy*(o.right===i?30:44)+4,{c:P.accent,s:12})}
  const j=(i+1)%3,k=(i+2)%3,mx=(Q[j][0]+Q[k][0])/2,my=(Q[j][1]+Q[k][1])/2,[sx,sy]=unit(mx-q[0],my-q[1]);if(o.sides&&o.sides[i])tx(g,o.sides[i],mx+sx*(Math.min(W,200)>0?20:20),my+sy*20+4,{c:P.text,s:12})});
 if(o.right!==undefined){const q=Q[o.right],a=Q[(o.right+1)%3],b=Q[(o.right+2)%3],[ax,ay]=unit(a[0]-q[0],a[1]-q[1]),[bx,by]=unit(b[0]-q[0],b[1]-q[1]),s=13;g.strokeStyle=P.accent;g.lineWidth=1.8;g.beginPath();g.moveTo(q[0]+ax*s,q[1]+ay*s);g.lineTo(q[0]+(ax+bx)*s,q[1]+(ay+by)*s);g.lineTo(q[0]+bx*s,q[1]+by*s);g.stroke()}};
/* unit circle picture. angs = [{d,t,c}] */
const drawUC=(cv,angs)=>{const{g,W,H,P}=cvs(cv,.86),R=Math.min(W,H)/2-34,cx=W/2,cy=H/2;
 line(g,cx-R-14,cy,cx+R+14,cy,P.muted,1);line(g,cx,cy-R-14,cx,cy+R+14,P.muted,1);g.strokeStyle=P.text;g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();
 [[0,'0°',1,0],[90,'90°',0,-1],[180,'180°',-1,0],[270,'270°',0,1]].forEach(a=>tx(g,a[1],cx+a[2]*(R+22),cy+a[3]*(R+16)+4,{c:P.muted,s:11,w:'400'}));
 angs.forEach((a,i)=>{const c=a.c||P.teal,t=rad(a.d),px=cx+R*cos(t),py=cy-R*sin(t);
  g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.arc(cx,cy,R*(.28+i*.1),0,-t,t>0?true:false);g.stroke();
  line(g,cx,cy,px,py,c,2.6);line(g,px,py,px,cy,c,1.4,[4,3]);line(g,px,py,cx,py,c,1.4,[4,3]);dot(g,px,py,5,c);
  const sx=Math.abs(cos(t))>.2?(px+cx)/2:px+(cos(t)>=0?14:-14),sy=cy+(py<cy?14:-8);
  tx(g,'cos = '+G(Z(cos(t)),3),(px+cx)/2,py<cy?cy+15:cy-7,{c:c,s:11});tx(g,'sin = '+G(Z(sin(t)),3),px+(cos(t)>=0?-7:7),(py+cy)/2,{c:c,s:11,a:cos(t)>=0?'right':'left'});
  tx(g,a.t,px+(cos(t)>=0?12:-12),py+(sin(t)>=0?-10:16),{c:c,s:13,a:cos(t)>=0?'left':'right'})})};
const triOut=(T,steps,found,title)=>{const{a,b,c,A,B,C}=T,s=(a+b+c)/2,area=.5*a*b*sin(rad(C)),Rc=a/(2*sin(rad(A))),ri=area/s,eps=1e-7,
 bySide=(Math.abs(a-b)<eps*c&&Math.abs(b-c)<eps*c)?'Equilateral':(Math.abs(a-b)<eps*c||Math.abs(b-c)<eps*c||Math.abs(a-c)<eps*c)?'Isosceles':'Scalene',mx=Math.max(A,B,C),byAng=Math.abs(mx-90)<1e-6?'Right-angled':mx>90?'Obtuse':'Acute';
 return{text:found.join(' · '),steps,info:[['Perimeter',G(a+b+c,5)],['Area',G(area,5)],['Circumradius (R = a / 2 sin A)',G(Rc,5)],['Inradius (r = Area / s)',G(ri,5)],['Type',bySide+', '+byAng.toLowerCase()]],infoTitle:'More about this triangle',
  cards:[['Side a',G(a,5)],['Side b',G(b,5)],['Side c',G(c,5)],['Angle A',A_(A),0,1],['Angle B',A_(B),0,1],['Angle C',A_(C),0,1]],
  pts:()=>[[b*cos(rad(C)),b*sin(rad(C))],[0,0],[a,0]],lab:{names:['A','B','C'],sides:['a = '+G(a,4),'b = '+G(b,4),'c = '+G(c,4)],angles:[A_(A),A_(B),A_(C)]}}};
const finTri=(r,T)=>{const o={cards:r.cards};delete r.cards;const P=r.pts();delete r.pts;const lab=r.lab;delete r.lab;o.draw=cv=>drawTri(cv,P,lab);return fin(r,o)};
const sel=(id,l,op)=>[id,l,'','selh',op],fld=(id,l,ph)=>[id,l,ph];
mkTool('trigonometry-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['right','Solve a right-angled triangle'],['any','Solve any triangle (sine and cosine rules)'],['ratio','Find sin, cos and tan of an angle'],['inv','Find an angle from a ratio (inverse trig)']]}],
 hint:'Angles are in degrees unless you choose otherwise. Sides can be in any unit; the answers use the same unit.',
 fields:h=>{const md=h.md||'right';
  if(md==='right'){const k=h.kr||'ll';return[sel('kr','What do you know?',[['ll','The two shorter sides (legs a and b)'],['lh','One leg and the hypotenuse'],['ang','One angle and one side']]),
   ...(k==='ll'?[fld('a','Leg a (opposite angle A)','e.g. 3'),fld('b','Leg b (next to angle A)','e.g. 4')]:k==='lh'?[fld('a','Leg a (opposite angle A)','e.g. 3'),fld('c','Hypotenuse c','e.g. 5')]:[fld('A','Angle A (degrees, 0 to 90)','e.g. 30'),fld('s','Length of the side you know','e.g. 10'),['sd','Which side is it?','','sel',[['a','Opposite angle A (side a)'],['b','Next to angle A (side b)'],['c','The hypotenuse (side c)']]]])]}
  if(md==='any'){const k=h.ka||'sss';return[sel('ka','What do you know?',[['sss','Three sides (SSS)'],['sas','Two sides and the angle between them (SAS)'],['asa','Two angles and one side (ASA or AAS)'],['ssa','Two sides and an angle not between them (SSA)']]),
   ...(k==='sss'?[fld('a','Side a','e.g. 7'),fld('b','Side b','e.g. 8'),fld('c','Side c','e.g. 9')]:k==='sas'?[fld('b','Side b','e.g. 8'),fld('c','Side c','e.g. 5'),fld('A','Angle A between them (degrees)','e.g. 60')]:k==='asa'?[fld('A','Angle A (degrees)','e.g. 40'),fld('B','Angle B (degrees)','e.g. 65'),fld('s','Length of the side you know','e.g. 12'),['sd','Which side is it?','','sel',[['a','Opposite angle A (side a)'],['b','Opposite angle B (side b)'],['c','Between A and B (side c)']]]]:[fld('a','Side a (opposite angle A)','e.g. 7'),fld('b','Side b','e.g. 10'),fld('A','Angle A (degrees)','e.g. 40')])]}
  if(md==='ratio')return[fld('x','Angle','e.g. 150'),['un','Angle unit','','sel',[['deg','Degrees'],['rad','Radians'],['pi','Multiples of π (1/6 means π/6)']]]];
  return[['fn','Ratio','','sel',[['sin','sin θ ='],['cos','cos θ ='],['tan','tan θ =']]],fld('v','Value of the ratio','e.g. 0.5')]},
 run:(h,f)=>{const md=h.md||'right';
  if(md==='right'){const k=h.kr||'ll';let a,b,c,A,B,st=[];
   if(k==='ll'){a=f.n('a');b=f.n('b');if(a<=0||b<=0)return 'Both sides must be positive numbers.';c=Math.hypot(a,b);A=deg(Math.atan2(a,b));B=90-A;
    st=['Pythagoras: ⟦c² = a² + b²⟧','Substitute: ⟦c² = '+G(a,5)+'² + '+G(b,5)+'² = '+G(a*a+b*b,6)+'⟧','Square root: ⟦c = √'+G(a*a+b*b,6)+' = '+G(c,5)+'⟧','Angle A: ⟦tan A = a / b = '+G(a,5)+' / '+G(b,5)+'⟧, so ⟦A = tan⁻¹('+G(a/b,5)+') = '+A_(A)+'⟧','Angle B: ⟦B = 90° − A = '+A_(B)+'⟧']}
   else if(k==='lh'){a=f.n('a');c=f.n('c');if(a<=0||c<=0)return 'Both lengths must be positive numbers.';if(a>=c)return 'The hypotenuse is the longest side, so it must be larger than the leg.';b=Math.sqrt(c*c-a*a);A=deg(Math.asin(a/c));B=90-A;
    st=['Pythagoras rearranged: ⟦b² = c² − a²⟧','Substitute: ⟦b² = '+G(c,5)+'² − '+G(a,5)+'² = '+G(c*c-a*a,6)+'⟧','Square root: ⟦b = '+G(b,5)+'⟧','Angle A: ⟦sin A = a / c = '+G(a,5)+' / '+G(c,5)+'⟧, so ⟦A = sin⁻¹('+G(a/c,5)+') = '+A_(A)+'⟧','Angle B: ⟦B = 90° − A = '+A_(B)+'⟧']}
   else{A=f.n('A');const s=f.n('s'),sd=f.raw('sd');if(!(A>0&&A<90))return 'Angle A must be between 0° and 90° in a right-angled triangle.';if(s<=0)return 'The side length must be a positive number.';B=90-A;const ta=rad(A);
    if(sd==='a'){a=s;c=a/sin(ta);b=a/tan(ta);st=['Side a is opposite A, so use sine for the hypotenuse: ⟦sin A = a / c⟧','⟦c = a / sin A = '+G(a,5)+' / sin '+A_(A)+' = '+G(c,5)+'⟧','Use tangent for the other leg: ⟦tan A = a / b⟧, so ⟦b = a / tan A = '+G(b,5)+'⟧']}
    else if(sd==='b'){b=s;a=b*tan(ta);c=b/cos(ta);st=['Side b is next to A, so use tangent for the opposite leg: ⟦tan A = a / b⟧','⟦a = b × tan A = '+G(b,5)+' × tan '+A_(A)+' = '+G(a,5)+'⟧','Use cosine for the hypotenuse: ⟦cos A = b / c⟧, so ⟦c = b / cos A = '+G(c,5)+'⟧']}
    else{c=s;a=c*sin(ta);b=c*cos(ta);st=['The hypotenuse is known, so use sine and cosine: ⟦sin A = a / c⟧ and ⟦cos A = b / c⟧','⟦a = c × sin A = '+G(c,5)+' × sin '+A_(A)+' = '+G(a,5)+'⟧','⟦b = c × cos A = '+G(c,5)+' × cos '+A_(A)+' = '+G(b,5)+'⟧']}
    st.push('Angle B: ⟦B = 90° − A = '+A_(B)+'⟧')}
   const area=a*b/2,P=[[0,b],[a,0],[0,0]];
   const r={text:'a = '+G(a,5)+' · b = '+G(b,5)+' · c = '+G(c,5)+' · A = '+A_(A)+' · B = '+A_(B),steps:st,check:['Check: a² + b² = '+G(a*a+b*b,6)+' and c² = '+G(c*c,6)+'.'],
    info:[['Perimeter',G(a+b+c,5)],['Area (½ × a × b)',G(area,5)],['sin A, cos A, tan A',G(sin(rad(A)),4)+', '+G(cos(rad(A)),4)+', '+G(tan(rad(A)),4)],['Memory aid','SOH-CAH-TOA: sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent']],infoTitle:'More about this triangle'};
   return fin(r,{cards:[['Side a',G(a,5)],['Side b',G(b,5)],['Hypotenuse c',G(c,5)],['Angle A',A_(A),0,1],['Angle B',A_(B),0,1],['Right angle','90°']],draw:cv=>drawTri(cv,P,{names:['A','B','C'],sides:['a = '+G(a,4),'b = '+G(b,4),'c = '+G(c,4)],angles:[A_(A),A_(B),''],right:2})})}
  if(md==='any'){const k=h.ka||'sss',al=['A','B','C'];
   if(k==='sss'){const a=f.n('a'),b=f.n('b'),c=f.n('c');if(a<=0||b<=0||c<=0)return 'All three sides must be positive numbers.';if(a+b<=c||a+c<=b||b+c<=a)return 'These sides cannot form a triangle: the two shorter sides must add up to more than the longest side.';
    const A=deg(Math.acos((b*b+c*c-a*a)/(2*b*c))),B=deg(Math.acos((a*a+c*c-b*b)/(2*a*c))),C=180-A-B;
    const st=['Cosine rule for angle A: ⟦cos A = (b² + c² − a²) / (2bc)⟧','Substitute: ⟦cos A = ('+G(b*b,5)+' + '+G(c*c,5)+' − '+G(a*a,5)+') / (2 × '+G(b,4)+' × '+G(c,4)+') = '+G((b*b+c*c-a*a)/(2*b*c),5)+'⟧','So ⟦A = '+A_(A)+'⟧','Cosine rule for angle B: ⟦cos B = (a² + c² − b²) / (2ac) = '+G((a*a+c*c-b*b)/(2*a*c),5)+'⟧, so ⟦B = '+A_(B)+'⟧','Angles add to 180°: ⟦C = 180° − A − B = '+A_(C)+'⟧'];
    const T=triOut({a,b,c,A,B,C},st,['A = '+A_(A),'B = '+A_(B),'C = '+A_(C)]);return finTri(T,T)}
   if(k==='sas'){const b=f.n('b'),c=f.n('c'),A=f.n('A');if(b<=0||c<=0)return 'Both sides must be positive numbers.';if(!(A>0&&A<180))return 'The angle must be between 0° and 180°.';
    const a=Math.sqrt(b*b+c*c-2*b*c*cos(rad(A))),B=deg(Math.acos((a*a+c*c-b*b)/(2*a*c))),C=180-A-B;
    const st=['Cosine rule for the missing side: ⟦a² = b² + c² − 2bc cos A⟧','Substitute: ⟦a² = '+G(b*b,5)+' + '+G(c*c,5)+' − 2 × '+G(b,4)+' × '+G(c,4)+' × cos '+A_(A)+' = '+G(a*a,6)+'⟧','So ⟦a = '+G(a,5)+'⟧','Cosine rule for angle B: ⟦cos B = (a² + c² − b²) / (2ac)⟧, so ⟦B = '+A_(B)+'⟧','Angles add to 180°: ⟦C = 180° − A − B = '+A_(C)+'⟧'];
    const T=triOut({a,b,c,A,B,C},st,['a = '+G(a,5),'B = '+A_(B),'C = '+A_(C)]);return finTri(T,T)}
   if(k==='asa'){const A=f.n('A'),B=f.n('B'),s=f.n('s'),sd=f.raw('sd');if(A<=0||B<=0)return 'Angles must be positive.';if(A+B>=180)return 'Two angles of a triangle must add up to less than 180°.';if(s<=0)return 'The side length must be a positive number.';
    const C=180-A-B,an={a:A,b:B,c:C},kk=s/sin(rad(an[sd])),a=kk*sin(rad(A)),b=kk*sin(rad(B)),c=kk*sin(rad(C));
    const st=['Angles add to 180°: ⟦C = 180° − '+G(A,5)+'° − '+G(B,5)+'° = '+A_(C)+'⟧','Sine rule: ⟦a / sin A = b / sin B = c / sin C⟧','The known side is '+sd+', opposite '+sd.toUpperCase()+' = '+A_(an[sd])+', so ⟦k = '+G(s,5)+' / sin '+A_(an[sd])+' = '+G(kk,6)+'⟧','Each side = k × sin of its angle: ⟦a = '+G(a,5)+'⟧, ⟦b = '+G(b,5)+'⟧, ⟦c = '+G(c,5)+'⟧'];
    const T=triOut({a,b,c,A,B,C},st,['C = '+A_(C),'a = '+G(a,5),'b = '+G(b,5),'c = '+G(c,5)]);return finTri(T,T)}
   const a=f.n('a'),b=f.n('b'),A=f.n('A');if(a<=0||b<=0)return 'Both sides must be positive numbers.';if(!(A>0&&A<180))return 'The angle must be between 0° and 180°.';
   const sB=b*sin(rad(A))/a;if(sB>1+1e-9)return 'No triangle exists. Side a is too short to reach the other side: b × sin A = '+G(b*sin(rad(A)),5)+' is larger than a = '+G(a,5)+'.';
   const cand=Math.abs(sB-1)<1e-9?[90]:[deg(Math.asin(sB)),180-deg(Math.asin(sB))],sols=cand.filter(B=>A+B<180-1e-9);
   if(!sols.length)return 'No triangle exists. Side a is shorter than side b and the given angle A is obtuse, so the angles cannot fit in 180°.';
   const Ts=sols.map(B=>{const C=180-A-B,c=a*sin(rad(C))/sin(rad(A));return{a,b,c,A,B,C}});
   const st=['Sine rule: ⟦sin B / b = sin A / a⟧','So ⟦sin B = b × sin A / a = '+G(b,4)+' × sin '+A_(A)+' / '+G(a,4)+' = '+G(sB,6)+'⟧','B = sin⁻¹('+G(sB,6)+') = '+A_(cand[0])+(cand.length>1?', or the other possibility 180° − '+A_(cand[0])+' = '+A_(cand[1]):'')];
   Ts.forEach((T,i)=>st.push((Ts.length>1?'Triangle '+(i+1)+': ':'')+'C = 180° − A − B = '+A_(T.C)+', and ⟦c = a × sin C / sin A = '+G(T.c,5)+'⟧'));
   st.push(Ts.length===2?'Both triangles are valid because side a is shorter than side b but long enough to reach. This is the ambiguous case of the sine rule.':Ts.length===1&&cand.length===2?'The second possible angle (180° − B) would make the angles add to more than 180°, so only one triangle fits.':'Exactly one triangle fits.');
   const T0=triOut(Ts[0],st,['B = '+A_(Ts[0].B),'C = '+A_(Ts[0].C),'c = '+G(Ts[0].c,5)]);
   if(Ts.length===2){T0.text='Two triangles:  B = '+A_(Ts[0].B)+', c = '+G(Ts[0].c,4)+'   or   B = '+A_(Ts[1].B)+', c = '+G(Ts[1].c,4);const T1=triOut(Ts[1],[],[]);T0.info.push(['Second triangle','a = '+G(a,4)+', b = '+G(b,4)+', c = '+G(Ts[1].c,5)+', A = '+A_(A)+', B = '+A_(Ts[1].B)+', C = '+A_(Ts[1].C)]);
    const o={cards:T0.cards};const P0=T0.pts(),L0=T0.lab,P1=T1.pts(),L1=T1.lab;delete T0.cards;delete T0.pts;delete T0.lab;o.draw=cv=>drawTri(cv,P0,L0);o.draw2=cv=>drawTri(cv,P1,L1);return fin(T0,o)}
   return finTri(T0,T0)}
  if(md==='ratio'){let x=f.n('x'),u=f.raw('un'),d=u==='deg'?x:u==='rad'?deg(x):x*180;if(Math.abs(d)>1e7)return 'Please use an angle smaller than 10,000,000°.';
   const t=((d%360)+360)%360,s=Z(sin(rad(d))),c=Z(cos(rad(d))),tn=Math.abs(c)<1e-12?null:s/c,cs=Math.abs(s)<1e-12?null:1/s,se=Math.abs(c)<1e-12?null:1/c,ct=Math.abs(s)<1e-12?null:c/s,ex=exactOf(t),
    quad=[0,90,180,270].includes(t)?'On an axis (between quadrants)':t<90?'Quadrant I (all ratios positive)':t<180?'Quadrant II (only sin is positive)':t<270?'Quadrant III (only tan is positive)':'Quadrant IV (only cos is positive)',ref=refAng(t);
   const v=q=>q===null?'undefined':G(q,6),st=[];if(u!=='deg')st.push('Convert to degrees: ⟦θ = '+G(d,8)+'°⟧');st.push('Find the equivalent angle between 0° and 360°: ⟦θ = '+G(t,8)+'°⟧','Reference angle (the acute angle to the x-axis): ⟦'+G(ref,8)+'°⟧. '+quad+'.','sin θ = '+v(s)+', cos θ = '+v(c)+', tan θ = '+v(tn),'Reciprocals: ⟦csc θ = 1 / sin θ⟧ = '+v(cs)+', ⟦sec θ = 1 / cos θ⟧ = '+v(se)+', ⟦cot θ = cos θ / sin θ⟧ = '+v(ct));
   const e=(i,val)=>ex?' ('+ex[i]+')':'';
   const r={text:'sin θ = '+v(s)+' · cos θ = '+v(c)+' · tan θ = '+v(tn),steps:st,check:['Check: sin² θ + cos² θ = '+G(s*s+c*c,8)+' (always 1).'],info:[['Angle in degrees',G(d,8)+'°'],['Angle in radians',Math.abs(d-Math.round(d))<1e-9?piStr(d)+'  ('+G(rad(d),6)+')':G(rad(d),8)],['Reference angle',G(ref,6)+'°'],['Quadrant',quad],...(ex?[['Exact values','sin = '+ex[0]+',  cos = '+ex[1]+',  tan = '+ex[2]]]:[])],infoTitle:'More about this angle'};
   return fin(r,{cards:[['sin θ',v(s)+(ex?'  ('+ex[0]+')':'')],['cos θ',v(c)+(ex?'  ('+ex[1]+')':'')],['tan θ',v(tn)+(ex&&ex[2]!=='undefined'?'  ('+ex[2]+')':'')],['csc θ',v(cs)],['sec θ',v(se)],['cot θ',v(ct)]],draw:cv=>drawUC(cv,[{d:t,t:G(t,5)+'°'}])})}
  const fn=f.raw('fn'),v=f.n('v');if((fn==='sin'||fn==='cos')&&Math.abs(v)>1)return 'The '+fn+' of a real angle is always between −1 and 1, so a value of '+G(v,6)+' has no angle.';
  const a0=fn==='sin'?deg(Math.asin(v)):fn==='cos'?deg(Math.acos(v)):deg(Math.atan(v)),m=x=>Z(((x%360)+360)%360),eps=1e-9;let sols=fn==='sin'?[m(a0),m(180-a0)]:fn==='cos'?[m(a0),m(360-a0)]:[m(a0),m(a0+180)];
  sols=sols.filter((x,i)=>sols.findIndex(y=>Math.abs(y-x)<eps||Math.abs(y-x-360)<eps)===i).sort((p,q)=>p-q);
  const gen=fn==='sin'?'θ = '+G(a0,6)+'° + 360°n   or   θ = '+G(180-a0,6)+'° + 360°n':fn==='cos'?'θ = ±'+G(a0,6)+'° + 360°n':'θ = '+G(a0,6)+'° + 180°n';
  const st=['Use the inverse function on a calculator: ⟦θ = '+fn+'⁻¹('+G(v,6)+') = '+A_(a0)+'⟧ (the principal value)','Because trig functions repeat, there is a second angle in each turn: '+(fn==='sin'?'⟦180° − '+A_(a0)+'⟧':fn==='cos'?'⟦360° − '+A_(a0)+'⟧':'⟦'+A_(a0)+' + 180°⟧'),'Angles between 0° and 360°: '+sols.map(A_).join(' and ')];
  const r={text:'θ = '+sols.map(A_).join('  and  ')+'   (0° to 360°)',steps:st,check:['Check: '+fn+' '+A_(sols[0])+' = '+G(Z((fn==='sin'?sin:fn==='cos'?cos:tan)(rad(sols[0]))),6)+'.'],info:[['Principal value',A_(a0)+'  =  '+piStr(a0)+' rad'],['All solutions (n is any whole number)',gen],['In radians (0 to 2π)',sols.map(x=>piStr(x)).join(' and ')]],infoTitle:'More about these angles'};
  return fin(r,{draw:cv=>drawUC(cv,sols.map((x,i)=>({d:x,t:G(x,5)+'°',c:i?X.css('--accent'):X.css('--teal')})))})}});
})();

/* ================= PROBABILITY CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,cvs,tx,line,dot,fin,bars,lnFact,mkTool,frac}=X;
const pct=p=>D(p*100,4)+'%',fx=p=>G(p,6);
const eps=1e-9,near=(a,b)=>Math.abs(a-b)<eps;
/* Venn diagram for two events; v = {a:only A, b:only B, ab:both, n:neither} */
const venn=(cv,v,nm)=>{const{g,W,H,P}=cvs(cv,.62),r=Math.min(H*.36,W*.22),cy=H/2+4,cxa=W/2-r*.55,cxb=W/2+r*.55;
 g.strokeStyle=P.muted;g.lineWidth=1.4;g.strokeRect(10,10,W-20,H-20);tx(g,'Everything possible = 1',18,H-18,{c:P.muted,s:11,a:'left',w:'400'});
 g.globalAlpha=.28;g.fillStyle=P.teal;g.beginPath();g.arc(cxa,cy,r,0,7);g.fill();g.fillStyle=P.accent;g.beginPath();g.arc(cxb,cy,r,0,7);g.fill();g.globalAlpha=1;
 g.lineWidth=2.2;g.strokeStyle=P.teal;g.beginPath();g.arc(cxa,cy,r,0,7);g.stroke();g.strokeStyle=P.accent;g.beginPath();g.arc(cxb,cy,r,0,7);g.stroke();
 tx(g,nm[0],cxa-r*.75,cy-r-6,{c:P.teal,s:14});tx(g,nm[1],cxb+r*.75,cy-r-6,{c:P.accent,s:14});
 tx(g,fx(v.a),cxa-r*.45,cy+5,{c:P.text,s:13});tx(g,fx(v.ab),W/2,cy+5,{c:P.text,s:13});tx(g,fx(v.b),cxb+r*.45,cy+5,{c:P.text,s:13});
 tx(g,'neither',W-52,H-34,{c:P.muted,s:11,w:'400'});tx(g,fx(v.n),W-52,H-18,{c:P.text,s:13});
 tx(g,'only '+nm[0],cxa-r*.45,cy+22,{c:P.muted,s:10,w:'400'});tx(g,'both',W/2,cy+22,{c:P.muted,s:10,w:'400'});tx(g,'only '+nm[1],cxb+r*.45,cy+22,{c:P.muted,s:10,w:'400'})};
/* grid of dots: k favourable out of n */
const dots=(cv,k,n)=>{const{g,W,H,P}=cvs(cv,n<=20?.3:.46),cols=Math.min(n,Math.max(5,Math.ceil(Math.sqrt(n*W/(H-30))))),rows=Math.ceil(n/cols),s=Math.min((W-30)/cols,(H-40)/rows),r=Math.min(s*.38,12),x0=(W-cols*s)/2+s/2;
 for(let i=0;i<n;i++)dot(g,x0+(i%cols)*s,26+Math.floor(i/cols)*s+s/2,r,i<k?P.accent:P.line);tx(g,k+' favourable (orange) out of '+n+' equally likely outcomes',W/2,H-10,{c:P.muted,s:11,w:'400'})};
const need01=(p,name)=>(p<-eps||p>1+eps)?name+' must be between 0 and 1 (or 0% and 100%).':null;
const sel=(id,l,op)=>[id,l,'','selh',op],PU=sel('pu','Enter probabilities as',[['dec','Decimals or fractions (0 to 1)'],['pct','Percentages (0 to 100)']]);
mkTool('probability-calculator',{cols:2,heads:[{id:'md',label:'Type of problem',opts:[['single','One event (favourable ÷ total outcomes)'],['two','Two events, A and B'],['bin','Repeated trials (binomial)'],['bayes','Conditional probability (Bayes\' rule)']]}],
 hint:'Probabilities are between 0 (impossible) and 1 (certain). Fractions like 1/6 are fine.',
 fields:h=>{const md=h.md||'single',u=h.pu==='pct'?' (%)':' (0 to 1)';
  if(md==='single')return[['k','Favourable outcomes','e.g. 3'],['n','Total possible outcomes','e.g. 10']];
  if(md==='two'){const k=h.kt||'ind';return[sel('kt','How are A and B related?',[['ind','Independent (one does not affect the other)'],['mut','Mutually exclusive (cannot both happen)'],['gen','I know P(A and B)'],['uni','I know P(A or B)']]),['pa','P(A)'+u,'e.g. 0.5'],['pb','P(B)'+u,'e.g. 0.4'],...(k==='gen'?[['pab','P(A and B)'+u,'e.g. 0.2']]:k==='uni'?[['pu2','P(A or B)'+u,'e.g. 0.7']]:[]),PU]}
  if(md==='bin')return[['n','Number of trials (n)','e.g. 10'],['p','Probability of success each time'+u,'e.g. 0.5'],['k','Number of successes (k)','e.g. 3'],PU];
  return[['pa','Prior probability P(A)'+u,'e.g. 0.01'],['pba','P(B | A): chance of B when A is true'+u,'e.g. 0.95'],['pbn','P(B | not A): chance of B when A is false'+u,'e.g. 0.05'],PU]},
 run:(h,f)=>{const md=h.md||'single',sc=h.pu==='pct'?100:1,P=id=>f.n(id)/sc;
  if(md==='single'){const k=f.n('k'),n=f.n('n');if(!Number.isInteger(k)||!Number.isInteger(n)||k<0||n<=0)return 'Enter whole numbers: favourable outcomes 0 or more, total outcomes at least 1.';if(k>n)return 'Favourable outcomes cannot be more than the total number of outcomes.';if(n>1e9)return 'Please use a total of 1,000,000,000 or fewer.';
   const p=k/n,fr=frac(k,n),odf=frac(k,n-k===0?1:n-k);
   const st=['Formula: ⟦P(A) = favourable outcomes / total outcomes⟧','Substitute: ⟦P(A) = '+k+' / '+n+'⟧','Simplify: ⟦P(A) = '+fr+' = '+fx(p)+'⟧ = '+pct(p),'Probability that A does not happen: ⟦P(not A) = 1 − P(A) = '+fx(1-p)+'⟧'];
   const r={text:'P(A) = '+fr+' = '+fx(p)+' = '+pct(p),steps:st,info:[['Probability of NOT A',frac(n-k,n)+' = '+fx(1-p)+' = '+pct(1-p)],['Odds in favour',k===n?'certain (no outcomes against)':k+' : '+(n-k)+(k&&n-k?'  (simplified '+frac(k,n-k).replace('/',' : ')+')':'')],['Odds against',k===0?'impossible':(n-k)+' : '+k],['Expected number in 100 trials',D(p*100,2)]],infoTitle:'More about this probability'};
   return fin(r,{cards:[['P(A)',fr],['Decimal',fx(p)],['Percentage',pct(p)],['P(not A)',frac(n-k,n)]],draw:n<=200?cv=>dots(cv,k,n):cv=>bars(cv,{l:['A','not A'],v:[p,1-p],ratio:.45,fmt:y=>D(y*100,0)+'%',hl:i=>i===0})})}
  if(md==='two'){const k=h.kt||'ind',a=P('pa'),b=P('pb');let e=need01(a,'P(A)')||need01(b,'P(B)');if(e)return e;let ab,st=[];
   if(k==='ind'){ab=a*b;st=['Independent events: ⟦P(A and B) = P(A) × P(B)⟧','Substitute: ⟦P(A and B) = '+fx(a)+' × '+fx(b)+' = '+fx(ab)+'⟧']}
   else if(k==='mut'){ab=0;if(a+b>1+eps)return 'Mutually exclusive events cannot have P(A) + P(B) above 1. Check your values.';st=['Mutually exclusive events cannot happen together: ⟦P(A and B) = 0⟧']}
   else if(k==='gen'){ab=P('pab');e=need01(ab,'P(A and B)');if(e)return e;st=['You gave P(A and B) = '+fx(ab)]}
   else{const u=P('pu2');e=need01(u,'P(A or B)');if(e)return e;ab=a+b-u;st=['Addition rule rearranged: ⟦P(A and B) = P(A) + P(B) − P(A or B)⟧','Substitute: ⟦P(A and B) = '+fx(a)+' + '+fx(b)+' − '+fx(u)+' = '+fx(ab)+'⟧']}
   if(ab<-1e-7||ab>Math.min(a,b)+1e-7)return 'These values are not possible together: P(A and B) cannot be negative or larger than P(A) or P(B).';
   if(a+b-ab>1+1e-7)return 'These values are not possible together: P(A or B) would be above 1.';
   ab=Math.max(0,ab);const un=a+b-ab,neither=1-un,pAgB=b>0?ab/b:null,pBgA=a>0?ab/a:null,indep=near(ab,a*b);
   st.push('Addition rule: ⟦P(A or B) = P(A) + P(B) − P(A and B)⟧','Substitute: ⟦P(A or B) = '+fx(a)+' + '+fx(b)+' − '+fx(ab)+' = '+fx(un)+'⟧','Neither happens: ⟦P(neither) = 1 − P(A or B) = '+fx(neither)+'⟧',pBgA===null?'P(B | A) is undefined because P(A) = 0.':'Conditional: ⟦P(B | A) = P(A and B) / P(A) = '+fx(ab)+' / '+fx(a)+' = '+fx(pBgA)+'⟧',pAgB===null?'P(A | B) is undefined because P(B) = 0.':'Conditional: ⟦P(A | B) = P(A and B) / P(B) = '+fx(ab)+' / '+fx(b)+' = '+fx(pAgB)+'⟧');
   const r={text:'P(A and B) = '+fx(ab)+' · P(A or B) = '+fx(un),steps:st,info:[['P(A only)',fx(a-ab)],['P(B only)',fx(b-ab)],['P(exactly one of A, B)',fx(a+b-2*ab)],['P(neither)',fx(neither)],['P(A | B)',pAgB===null?'undefined':fx(pAgB)],['P(B | A)',pBgA===null?'undefined':fx(pBgA)],['Independent?',indep?'Yes: P(A and B) = P(A) × P(B)':'No: P(A and B) ≠ P(A) × P(B), so knowing one event changes the chance of the other']],infoTitle:'All the probabilities'};
   return fin(r,{cards:[['P(A and B)',fx(ab)],['P(A or B)',fx(un)],['P(neither)',fx(neither)],['Independent?',indep?'Yes':'No']],draw:cv=>venn(cv,{a:a-ab,b:b-ab,ab,n:neither},['A','B'])})}
  if(md==='bin'){const n=f.n('n'),p=P('p'),k=f.n('k');if(!Number.isInteger(n)||n<1||n>5000)return 'The number of trials must be a whole number from 1 to 5000.';let e=need01(p,'The probability of success');if(e)return e;if(!Number.isInteger(k)||k<0||k>n)return 'The number of successes must be a whole number from 0 to '+n+'.';
   const lf=lnFact(n),pm=i=>{if(p<=0)return i===0?1:0;if(p>=1)return i===n?1:0;return Math.exp(lf-lnFact(i)-lnFact(n-i)+i*Math.log(p)+(n-i)*Math.log(1-p))},arr=Array.from({length:n+1},(_,i)=>pm(i));
   const sm=(a,b)=>{let t=0;for(let i=a;i<=b;i++)t+=arr[i];return t},eq=arr[k],lt=sm(0,k-1),le=lt+eq,gt=sm(k+1,n),ge=eq+gt,mean=n*p,vr=n*p*(1-p),sd=Math.sqrt(vr),one=1-Math.pow(1-p,n),mode=Math.floor((n+1)*p);
   const st=['Binomial formula: ⟦P(X = k) = nCk × pᵏ × (1 − p)ⁿ⁻ᵏ⟧','Substitute: ⟦P(X = '+k+') = '+(n<=170?G(Math.exp(lf-lnFact(k)-lnFact(n-k)),8):'C('+n+', '+k+')')+' × '+fx(p)+'^'+k+' × '+fx(1-p)+'^'+(n-k)+'⟧','Calculate: ⟦P(X = '+k+') = '+fx(eq)+'⟧','Cumulative: ⟦P(X ≤ '+k+') = P(0) + P(1) + … + P('+k+') = '+fx(le)+'⟧','Complement: ⟦P(X ≥ '+k+') = 1 − P(X ≤ '+(k-1)+') = '+fx(ge)+'⟧','Mean ⟦μ = n × p = '+G(mean,6)+'⟧, variance ⟦σ² = n × p × (1 − p) = '+G(vr,6)+'⟧'];
   const r={text:'P(X = '+k+') = '+fx(eq)+' = '+pct(eq),steps:st,check:['Check: all the probabilities from 0 to '+n+' add up to '+G(arr.reduce((s,x)=>s+x,0),8)+'.'],info:[['P(at least one success)',fx(one)+' = '+pct(one)],['Most likely number of successes',String(mode)+(Math.abs(mode-(n+1)*p)<1e-9&&mode>0?' and '+(mode-1):'')],['Standard deviation',G(sd,6)]],infoTitle:'More about this distribution'};
   const lo=n<=40?0:Math.max(0,Math.floor(mean-4*sd)),hi=n<=40?n:Math.min(n,Math.ceil(mean+4*sd)),idx=[];for(let i=lo;i<=hi;i++)idx.push(i);
   return fin(r,{cards:[['P(X = '+k+')',fx(eq)],['P(X ≤ '+k+')',fx(le)],['P(X ≥ '+k+')',fx(ge)],['P(X < '+k+')',fx(lt)],['P(X > '+k+')',fx(gt)],['Mean',G(mean,6)]],draw:cv=>bars(cv,{l:idx,v:idx.map(i=>arr[i]),hl:i=>idx[i]===k,title:'Probability of each number of successes (orange = '+k+')',ratio:.62,xl:'Number of successes'})})}
  const a=P('pa'),s1=P('pba'),s2=P('pbn');let e=need01(a,'P(A)')||need01(s1,'P(B | A)')||need01(s2,'P(B | not A)');if(e)return e;
  const pb=s1*a+s2*(1-a);if(pb<=0)return 'P(B) works out as 0, so P(A | B) cannot be found. Try different values.';
  const post=s1*a/pb,N=10000,tpA=N*a*s1,fpA=N*(1-a)*s2;
  const st=['Total probability of B: ⟦P(B) = P(B | A) × P(A) + P(B | not A) × P(not A)⟧','Substitute: ⟦P(B) = '+fx(s1)+' × '+fx(a)+' + '+fx(s2)+' × '+fx(1-a)+' = '+fx(pb)+'⟧',"Bayes' rule: ⟦P(A | B) = P(B | A) × P(A) / P(B)⟧",'Substitute: ⟦P(A | B) = '+fx(s1)+' × '+fx(a)+' / '+fx(pb)+' = '+fx(post)+'⟧','So P(A | B) = '+pct(post)+'. Learning that B happened changes the chance of A from '+pct(a)+' to '+pct(post)+'.'];
  const r={text:'P(A | B) = '+fx(post)+' = '+pct(post),steps:st,info:[['P(B), overall',fx(pb)+' = '+pct(pb)],['P(not A | B)',fx(1-post)],['In 10,000 people','A is true for '+G(N*a,6)+'; B happens for '+G(tpA,5)+' of them and for '+G(fpA,5)+' of the '+G(N*(1-a),6)+' others. So '+G(tpA,5)+' of '+G(tpA+fpA,5)+' people with B really have A.']],infoTitle:'In plain numbers'};
  return fin(r,{cards:[['Prior P(A)',pct(a)],['Posterior P(A | B)',pct(post),0,1],['P(B)',pct(pb)]],draw:cv=>{const{g,W,H,P:C}=cvs(cv,.56),L=16,w=W-2*L,tot=tpA+fpA;tx(g,'Of 10,000 people, those for whom B happens',W/2,22,{c:C.text,s:13});
   g.fillStyle=C.accent;g.fillRect(L,36,w*tpA/tot,30);g.fillStyle=C.teal;g.fillRect(L+w*tpA/tot,36,w*fpA/tot,30);
   g.fillStyle=C.accent;g.fillRect(L,82,12,12);tx(g,'have A: '+G(tpA,4),L+18,93,{c:C.text,s:12,a:'left'});g.fillStyle=C.teal;g.fillRect(W/2+4,82,12,12);tx(g,'do not have A: '+G(fpA,4),W/2+22,93,{c:C.text,s:12,a:'left'});
   tx(g,'P(A | B) = '+pct(post),W/2,128,{c:C.text,s:15});tx(g,'prior was '+pct(a),W/2,148,{c:C.muted,s:12,w:'400'})}})}});
})();

/* ================= COORDINATE GEOMETRY CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,deg,cvs,tx,line,dot,fin,mkTool,niceStep}=X;
const Z=v=>Math.abs(v)<1e-10?0:v,pt=(x,y,d=4)=>'('+G(Z(x),d)+', '+G(Z(y),d)+')';
/* signed term for equations: sg(3,'x') => " + 3x" */
const tm=(c,v,first)=>{c=Z(c);if(c===0)return '';const a=Math.abs(c),n=(a===1&&v)?'':G(a,5);return (c<0?(first?'−':' − '):(first?'':' + '))+n+v};
const lineEq=(a,b,c)=>{const t=(tm(a,'x',true)+tm(b,'y',!tm(a,'x',true)))+(Z(c)===0?'':(Z(c)<0?' − ':' + ')+G(Math.abs(c),5));return (t||'0')+' = 0'};
const sqt=(v,ch)=>Z(v)===0?ch+'²':'('+ch+(v>0?' − ':' + ')+G(Math.abs(v),5)+')²';
const circEq=(h,k,r)=>sqt(h,'x')+' + '+sqt(k,'y')+' = '+G(r*r,6);
const genCirc=(h,k,r)=>'x² + y²'+(Z(-2*h)===0?'':(-2*h<0?' − ':' + ')+G(Math.abs(2*h),5)+'x')+(Z(-2*k)===0?'':(-2*k<0?' − ':' + ')+G(Math.abs(2*k),5)+'y')+(Z(h*h+k*k-r*r)===0?'':(h*h+k*k-r*r<0?' − ':' + ')+G(Math.abs(h*h+k*k-r*r),6))+' = 0';
/* coordinate plane. o: {pts:[{x,y,t,c}], segs:[[i,j]], lines:[[a,b,c]], circles:[{x,y,r,c}], poly:[[x,y]...]} */
const plane=(cv,o)=>{const{g,W,H,P}=cvs(cv,.86);let xs=[],ys=[];(o.pts||[]).forEach(p=>{xs.push(p.x);ys.push(p.y)});(o.circles||[]).forEach(c=>{xs.push(c.x-c.r,c.x+c.r);ys.push(c.y-c.r,c.y+c.r)});(o.poly||[]).forEach(p=>{xs.push(p[0]);ys.push(p[1])});
 let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);if(x0>0&&x0<(x1-x0))x0=0;if(x1<0&&-x1<(x1-x0))x1=0;if(y0>0&&y0<(y1-y0))y0=0;if(y1<0&&-y1<(y1-y0))y1=0;
 let wx=x1-x0||2,wy=y1-y0||2;const px=.14;x0-=wx*px;x1+=wx*px;y0-=wy*px;y1+=wy*px;wx=x1-x0;wy=y1-y0;const m=14,s=Math.min((W-2*m)/wx,(H-2*m)/wy),ox=(W-wx*s)/2-x0*s,oy=(H+wy*s)/2+y0*s,X_=x=>ox+x*s,Y_=y=>oy-y*s;
 const st=niceStep(Math.max(wx,wy)/6);g.font='10px Lato,sans-serif';
 for(let x=Math.ceil(x0/st)*st;x<=x1;x+=st){line(g,X_(x),Y_(y0),X_(x),Y_(y1),P.line,1);if(Math.abs(x)>1e-9)tx(g,G(x,3),X_(x),Math.min(H-3,Math.max(11,Y_(0)+12)),{c:P.muted,s:10,w:'400'})}
 for(let y=Math.ceil(y0/st)*st;y<=y1;y+=st){line(g,X_(x0),Y_(y),X_(x1),Y_(y),P.line,1);if(Math.abs(y)>1e-9)tx(g,G(y,3),Math.min(W-14,Math.max(14,X_(0)-5)),Y_(y)+3,{c:P.muted,s:10,w:'400',a:'right'})}
 if(x0<=0&&x1>=0)line(g,X_(0),Y_(y0),X_(0),Y_(y1),P.text,1.4);if(y0<=0&&y1>=0)line(g,X_(x0),Y_(0),X_(x1),Y_(0),P.text,1.4);
 if(o.poly&&o.poly.length>2){g.beginPath();o.poly.forEach((p,i)=>i?g.lineTo(X_(p[0]),Y_(p[1])):g.moveTo(X_(p[0]),Y_(p[1])));g.closePath();g.fillStyle=P.teal+'30';g.fill();g.strokeStyle=P.teal;g.lineWidth=2.4;g.lineJoin='round';g.stroke()}
 (o.circles||[]).forEach(c=>{g.beginPath();g.arc(X_(c.x),Y_(c.y),c.r*s,0,7);g.fillStyle=(c.c||P.teal)+'22';g.fill();g.strokeStyle=c.c||P.teal;g.lineWidth=2.4;g.stroke()});
 (o.lines||[]).forEach(l=>{const[a,b,c]=l.e,col=l.c||P.accent;let p1,p2;if(Math.abs(b)>=Math.abs(a)){p1=[x0,(-c-a*x0)/b];p2=[x1,(-c-a*x1)/b]}else{p1=[(-c-b*y0)/a,y0];p2=[(-c-b*y1)/a,y1]}line(g,X_(p1[0]),Y_(p1[1]),X_(p2[0]),Y_(p2[1]),col,2.2,l.d?[6,4]:null)});
 (o.segs||[]).forEach(sg=>{const a=o.pts[sg[0]],b=o.pts[sg[1]];line(g,X_(a.x),Y_(a.y),X_(b.x),Y_(b.y),sg[2]||P.teal,sg[3]||2.4,sg[4])});
 (o.pts||[]).forEach(p=>{dot(g,X_(p.x),Y_(p.y),5,p.c||P.accent);if(p.t){const right=X_(p.x)<W*.62;tx(g,p.t,X_(p.x)+(right?9:-9),Y_(p.y)+(p.up?-10:16),{c:P.text,s:11,a:right?'left':'right'})}})};
const sel=(id,l,op)=>[id,l,'','selh',op],fld=(id,l,ph)=>[id,l,ph],P2=(i,a,b)=>[fld('x'+i,'x'+(a||'')+' ','e.g. 1'),fld('y'+i,'y'+(a||'')+' ','e.g. 2')];
const circ3=(x1,y1,x2,y2,x3,y3)=>{const d=2*(x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2));if(Math.abs(d)<1e-12)return null;const a=x1*x1+y1*y1,b=x2*x2+y2*y2,c=x3*x3+y3*y3;return{x:(a*(y2-y3)+b*(y3-y1)+c*(y1-y2))/d,y:(a*(x3-x2)+b*(x1-x3)+c*(x2-x1))/d}};
mkTool('coordinate-geometry-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['circle','Circles: equations, tangents and chords'],['tri','Triangle from three points: centres, area, angles'],['sec','Divide a line segment in a ratio'],['pl','Point and line: distance, parallel, perpendicular'],['poly','Area of a polygon from its corners']]}],
 hint:'Type whole numbers, decimals or fractions like 1/2. For the slope, gradient, distance and midpoint of two points, use the Slope Calculator.',
 fields:h=>{const md=h.md||'circle';
  if(md==='circle'){const k=h.kc||'cr';return[sel('kc','What do you know?',[['cr','Centre and radius'],['gen','General form x² + y² + Dx + Ey + F = 0'],['p3','Three points on the circle'],['dia','The two ends of a diameter'],['lc','A line and a circle (intersection, tangent)']]),
   ...(k==='cr'?[fld('h','Centre x (h)','e.g. 2'),fld('k','Centre y (k)','e.g. −3'),fld('r','Radius (r)','e.g. 5')]:k==='gen'?[fld('D','D','e.g. −4'),fld('E','E','e.g. 6'),fld('F','F','e.g. −12')]:k==='p3'?[fld('x1','x₁','e.g. 0'),fld('y1','y₁','e.g. 5'),fld('x2','x₂','e.g. 5'),fld('y2','y₂','e.g. 0'),fld('x3','x₃','e.g. 0'),fld('y3','y₃','e.g. −5')]:k==='dia'?[fld('x1','x₁','e.g. 1'),fld('y1','y₁','e.g. 2'),fld('x2','x₂','e.g. 7'),fld('y2','y₂','e.g. 10')]:[fld('h','Circle centre x (h)','e.g. 0'),fld('k','Circle centre y (k)','e.g. 0'),fld('r','Circle radius (r)','e.g. 5'),fld('a','Line: coefficient of x (a)','e.g. 1'),fld('b','Line: coefficient of y (b)','e.g. 1'),fld('c','Line: constant (c)  in ax + by + c = 0','e.g. −1')])]}
  if(md==='tri')return[fld('x1','x₁','e.g. 0'),fld('y1','y₁','e.g. 0'),fld('x2','x₂','e.g. 6'),fld('y2','y₂','e.g. 0'),fld('x3','x₃','e.g. 2'),fld('y3','y₃','e.g. 5')];
  if(md==='sec')return[fld('x1','x₁','e.g. 1'),fld('y1','y₁','e.g. 2'),fld('x2','x₂','e.g. 9'),fld('y2','y₂','e.g. 10'),fld('m','m: the part from point 1 to P','e.g. 3'),fld('n','n: the part from P to point 2','e.g. 1'),['ty','Type of division','','sel',[['in','Internal (the point lies between the two points)'],['ex','External (the point lies beyond the segment)']]]];
  if(md==='pl')return[fld('x0','Point x','e.g. 3'),fld('y0','Point y','e.g. 4'),fld('a','Line: coefficient of x (a)','e.g. 3'),fld('b','Line: coefficient of y (b)','e.g. 4'),fld('c','Line: constant (c)  in ax + by + c = 0','e.g. −5')];
  return[['pts','Corners in order, one pair per line (x, y)','1,1\n5,1\n5,4\n1,4','area']]},
 run:(h,f)=>{const md=h.md||'circle',n=id=>f.n(id);
  if(md==='circle'){const k=h.kc||'cr';let cx,cy,r,st=[],pts=[],extra=[],lines=[];
   if(k==='cr'||k==='lc'){cx=n('h');cy=n('k');r=n('r');if(r<=0)return 'The radius must be a positive number.';st=['Circle with centre (h, k) and radius r: ⟦(x − h)² + (y − k)² = r²⟧','Substitute: ⟦'+circEq(cx,cy,r)+'⟧']}
   else if(k==='gen'){const Dd=n('D'),E=n('E'),F=n('F');cx=-Dd/2;cy=-E/2;const r2=cx*cx+cy*cy-F;if(r2<=1e-12)return r2<-1e-12?'This is not a real circle: r² = (D/2)² + (E/2)² − F is negative.':'This describes a single point, not a circle (the radius is 0).';r=Math.sqrt(r2);
    st=['Complete the square. Centre: ⟦(−D / 2, −E / 2) = '+pt(cx,cy)+'⟧','Radius: ⟦r² = (D / 2)² + (E / 2)² − F = '+G(cx*cx,6)+' + '+G(cy*cy,6)+' − '+G(F,6)+' = '+G(r2,6)+'⟧','So ⟦r = '+G(r,6)+'⟧ and the standard form is ⟦'+circEq(cx,cy,r)+'⟧']}
   else if(k==='p3'){const[x1,y1,x2,y2,x3,y3]=['x1','y1','x2','y2','x3','y3'].map(n),c=circ3(x1,y1,x2,y2,x3,y3);if(!c)return 'These three points lie on one straight line (or two are the same), so no circle passes through all of them.';cx=c.x;cy=c.y;r=Math.hypot(x1-cx,y1-cy);pts=[{x:x1,y:y1,t:pt(x1,y1,3)},{x:x2,y:y2,t:pt(x2,y2,3)},{x:x3,y:y3,t:pt(x3,y3,3)}];
    st=['The centre is the same distance from all three points. Solve ⟦(x − x₁)² + (y − y₁)² = (x − x₂)² + (y − y₂)²⟧ and the same for points 2 and 3.','Centre: ⟦'+pt(cx,cy,6)+'⟧','Radius = distance from the centre to a point: ⟦r = '+G(r,6)+'⟧','Equation: ⟦'+circEq(cx,cy,r)+'⟧'];extra.push(['Check: distance to each point',G(Math.hypot(x1-cx,y1-cy),6)+', '+G(Math.hypot(x2-cx,y2-cy),6)+', '+G(Math.hypot(x3-cx,y3-cy),6)])}
   else if(k==='dia'){const[x1,y1,x2,y2]=['x1','y1','x2','y2'].map(n);if(x1===x2&&y1===y2)return 'The two ends of a diameter must be different points.';cx=(x1+x2)/2;cy=(y1+y2)/2;r=Math.hypot(x2-x1,y2-y1)/2;pts=[{x:x1,y:y1,t:pt(x1,y1,3)},{x:x2,y:y2,t:pt(x2,y2,3)}];
    st=['The centre is the midpoint of the diameter: ⟦'+pt(cx,cy,6)+'⟧','The radius is half the diameter: ⟦r = 1/2 × √((x₂ − x₁)² + (y₂ − y₁)²) = '+G(r,6)+'⟧','Equation: ⟦'+circEq(cx,cy,r)+'⟧']}
   if(k==='lc'){const a=n('a'),b=n('b'),c=n('c');if(Z(a)===0&&Z(b)===0)return 'a and b cannot both be 0: that is not a line.';const nr=Math.hypot(a,b),d=Math.abs(a*cx+b*cy+c)/nr,s=(a*cx+b*cy+c)/(nr*nr),fx=cx-a*s,fy=cy-b*s;lines=[{e:[a,b,c]}];
    st.push('Distance from the centre to the line: ⟦d = |a h + b k + c| / √(a² + b²) = '+G(Math.abs(a*cx+b*cy+c),6)+' / '+G(nr,6)+' = '+G(d,6)+'⟧');
    let res,ip=[];if(Math.abs(d-r)<1e-9*Math.max(1,r)){res='Tangent: the line touches the circle at one point '+pt(fx,fy,5);ip=[[fx,fy]];st.push('d = r, so the line is a tangent and touches the circle at the foot of the perpendicular: ⟦'+pt(fx,fy,6)+'⟧')}
    else if(d>r){res='The line does not meet the circle (d is greater than r).';st.push('d > r ('+G(d,5)+' > '+G(r,5)+'), so the line misses the circle.')}
    else{const hl=Math.sqrt(r*r-d*d),ux=-b/nr,uy=a/nr;ip=[[fx+ux*hl,fy+uy*hl],[fx-ux*hl,fy-uy*hl]];res='The line cuts the circle at '+pt(...ip[0],5)+' and '+pt(...ip[1],5);st.push('d < r, so the line cuts the circle twice. Half-chord: ⟦√(r² − d²) = '+G(hl,6)+'⟧','Intersection points: ⟦'+pt(...ip[0],6)+'⟧ and ⟦'+pt(...ip[1],6)+'⟧');extra.push(['Length of the chord',G(2*hl,6)])}
    pts=ip.map(p=>({x:p[0],y:p[1],t:pt(p[0],p[1],3)}));const rr={text:res,steps:st,info:[['Circle',circEq(cx,cy,r)],['Line',lineEq(a,b,c)],['Distance from centre to line',G(d,6)],...extra],infoTitle:'Line and circle'};
    return fin(rr,{cards:[['Distance d',G(d,5)],['Radius r',G(r,5)],['Meets at',ip.length+' point'+(ip.length===1?'':'s'),0,1]],draw:cv=>plane(cv,{circles:[{x:cx,y:cy,r}],lines,pts:[{x:cx,y:cy,t:'centre',c:X.css('--teal'),up:1},...pts]})})}
   const info=[['Centre',pt(cx,cy,6)],['Radius',G(r,6)],['Diameter',G(2*r,6)],['Circumference (2πr)',G(2*Math.PI*r,6)],['Area (πr²)',G(Math.PI*r*r,6)],['Standard form',circEq(cx,cy,r)],['General form',genCirc(cx,cy,r)],...extra];
   return fin({text:circEq(cx,cy,r),steps:st,info,infoTitle:'All about this circle'},{cards:[['Centre',pt(cx,cy,5)],['Radius',G(r,5)],['Area',G(Math.PI*r*r,5)],['Circumference',G(2*Math.PI*r,5)]],draw:cv=>plane(cv,{circles:[{x:cx,y:cy,r}],pts:[{x:cx,y:cy,t:'centre '+pt(cx,cy,3),c:X.css('--teal'),up:1},...pts]})})}
  if(md==='tri'){const[x1,y1,x2,y2,x3,y3]=['x1','y1','x2','y2','x3','y3'].map(n),ar2=(x2-x1)*(y3-y1)-(x3-x1)*(y2-y1);if(Math.abs(ar2)<1e-12)return 'These three points lie on one straight line, so they do not form a triangle (the area is 0).';
   const a=Math.hypot(x3-x2,y3-y2),b=Math.hypot(x3-x1,y3-y1),c=Math.hypot(x2-x1,y2-y1),area=Math.abs(ar2)/2,gx=(x1+x2+x3)/3,gy=(y1+y2+y3)/3,cc=circ3(x1,y1,x2,y2,x3,y3),R=Math.hypot(x1-cc.x,y1-cc.y),s=(a+b+c)/2,ri=area/s,ix=(a*x1+b*x2+c*x3)/(a+b+c),iy=(a*y1+b*y2+c*y3)/(a+b+c),hx=3*gx-2*cc.x,hy=3*gy-2*cc.y,
    ang=(p,q,r_)=>deg(Math.acos(Math.max(-1,Math.min(1,(q*q+r_*r_-p*p)/(2*q*r_))))),A=ang(a,b,c),B=ang(b,a,c),C=180-A-B,eps=1e-7*Math.max(a,b,c),mx=Math.max(A,B,C),
    bySide=(Math.abs(a-b)<eps&&Math.abs(b-c)<eps)?'Equilateral':(Math.abs(a-b)<eps||Math.abs(b-c)<eps||Math.abs(a-c)<eps)?'Isosceles':'Scalene',byAng=Math.abs(mx-90)<1e-6?'right-angled':mx>90?'obtuse':'acute';
   const st=['Side lengths use the distance formula: ⟦d = √((x₂ − x₁)² + (y₂ − y₁)²)⟧','⟦AB = '+G(c,6)+'⟧, ⟦BC = '+G(a,6)+'⟧, ⟦CA = '+G(b,6)+'⟧','Area by the shoelace formula: ⟦Area = 1/2 × |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)| = '+G(area,6)+'⟧','Centroid (average of the corners): ⟦((x₁ + x₂ + x₃) / 3, (y₁ + y₂ + y₃) / 3) = '+pt(gx,gy,6)+'⟧','Circumcentre (equidistant from all corners) = '+pt(cc.x,cc.y,6)+', circumradius ⟦R = '+G(R,6)+'⟧','Incentre = '+pt(ix,iy,6)+', inradius ⟦r = Area / s = '+G(ri,6)+'⟧','Angles from the cosine rule: ⟦A = '+D(A,3)+'°⟧, ⟦B = '+D(B,3)+'°⟧, ⟦C = '+D(C,3)+'°⟧'];
   const T=X.css('--teal'),O=X.css('--accent'),pts=[{x:x1,y:y1,t:'A '+pt(x1,y1,3),c:T},{x:x2,y:y2,t:'B '+pt(x2,y2,3),c:T},{x:x3,y:y3,t:'C '+pt(x3,y3,3),c:T},{x:gx,y:gy,t:'G',c:O,up:1},{x:cc.x,y:cc.y,t:'O',c:X.css('--red'),up:1}];
   return fin({text:'Area = '+G(area,6)+' · Perimeter = '+G(a+b+c,6),steps:st,info:[['Type',bySide+' and '+byAng],['Angles','A = '+D(A,3)+'°, B = '+D(B,3)+'°, C = '+D(C,3)+'°'],['Centroid G',pt(gx,gy,6)],['Circumcentre O',pt(cc.x,cc.y,6)+', radius '+G(R,6)],['Incentre',pt(ix,iy,6)+', radius '+G(ri,6)],['Orthocentre',pt(hx,hy,6)]],infoTitle:'Triangle centres and type'},{cards:[['Area',G(area,5),0,1],['Perimeter',G(a+b+c,5)],['Centroid',pt(gx,gy,4)],['Circumcentre',pt(cc.x,cc.y,4)]],draw:cv=>plane(cv,{poly:[[x1,y1],[x2,y2],[x3,y3]],circles:[{x:cc.x,y:cc.y,r:R,c:O}],pts})})}
  if(md==='sec'){const[x1,y1,x2,y2,m,nn]=['x1','y1','x2','y2','m','n'].map(n),ty=f.raw('ty');if(x1===x2&&y1===y2)return 'The two points must be different.';if(m<=0||nn<=0)return 'Both parts of the ratio must be positive numbers.';
   let px,py,st;if(ty==='in'){px=(nn*x1+m*x2)/(m+nn);py=(nn*y1+m*y2)/(m+nn);st=['Section formula (internal division, AP : PB = m : n): ⟦P = ((n × x₁ + m × x₂) / (m + n), (n × y₁ + m × y₂) / (m + n))⟧','Substitute: ⟦x = ('+G(nn,5)+' × '+G(x1,5)+' + '+G(m,5)+' × '+G(x2,5)+') / ('+G(m,5)+' + '+G(nn,5)+') = '+G(Z(px),6)+'⟧','⟦y = ('+G(nn,5)+' × '+G(y1,5)+' + '+G(m,5)+' × '+G(y2,5)+') / ('+G(m,5)+' + '+G(nn,5)+') = '+G(Z(py),6)+'⟧']}
   else{if(Math.abs(m-nn)<1e-12)return 'An external division needs m and n to be different (when m = n the point would be at infinity).';px=(m*x2-nn*x1)/(m-nn);py=(m*y2-nn*y1)/(m-nn);st=['External division in the ratio m : n: ⟦P = ((m × x₂ − n × x₁) / (m − n), (m × y₂ − n × y₁) / (m − n))⟧','Substitute: ⟦x = ('+G(m,5)+' × '+G(x2,5)+' − '+G(nn,5)+' × '+G(x1,5)+') / ('+G(m,5)+' − '+G(nn,5)+') = '+G(Z(px),6)+'⟧','⟦y = ('+G(m,5)+' × '+G(y2,5)+' − '+G(nn,5)+' × '+G(y1,5)+') / ('+G(m,5)+' − '+G(nn,5)+') = '+G(Z(py),6)+'⟧']}
   const d1=Math.hypot(px-x1,py-y1),d2=Math.hypot(px-x2,py-y2),T=X.css('--teal');
   return fin({text:'P = '+pt(px,py,6),steps:st,check:['Check: (distance from point 1 to P) ÷ (distance from P to point 2) = '+G(d1,5)+' ÷ '+G(d2,5)+' = '+G(d1/d2,5)+', and m ÷ n = '+G(m/nn,5)+'. '+(Math.abs(d1/d2-m/nn)<1e-6?'They match.':'')],info:[['Distance from point 1 to P',G(d1,6)],['Distance from P to point 2',G(d2,6)],['Length of the segment',G(Math.hypot(x2-x1,y2-y1),6)]],infoTitle:'More about the division'},{cards:[['Point P',pt(px,py,5),0,1],['Ratio',G(m,4)+' : '+G(nn,4)],['Division',ty==='in'?'Internal':'External']],draw:cv=>plane(cv,{pts:[{x:x1,y:y1,t:'1 '+pt(x1,y1,3),c:T},{x:x2,y:y2,t:'2 '+pt(x2,y2,3),c:T},{x:px,y:py,t:'P '+pt(px,py,3),up:1}],segs:[[0,1]],lines:ty==='ex'?[{e:[y2-y1,x1-x2,x2*y1-x1*y2],d:1}]:[]})})}
  if(md==='pl'){const x0=n('x0'),y0=n('y0'),a=n('a'),b=n('b'),c=n('c');if(Z(a)===0&&Z(b)===0)return 'a and b cannot both be 0: that is not a line.';const nr=Math.hypot(a,b),v=a*x0+b*y0+c,d=Math.abs(v)/nr,s=v/(nr*nr),fx=x0-a*s,fy=y0-b*s,rx=x0-2*a*s,ry=y0-2*b*s;
   const par=[a,b,-(a*x0+b*y0)],perp=[b,-a,-(b*x0-a*y0)],slope=Z(b)===0?'vertical (undefined slope)':G(-a/b,6),st=['Distance from a point to a line: ⟦d = |a x₀ + b y₀ + c| / √(a² + b²)⟧','Substitute: ⟦d = |'+G(a,5)+' × '+G(x0,5)+' + '+G(b,5)+' × '+G(y0,5)+' + '+G(c,5)+'| / √('+G(a*a,5)+' + '+G(b*b,5)+') = '+G(Math.abs(v),6)+' / '+G(nr,6)+' = '+G(d,6)+'⟧','Foot of the perpendicular (closest point on the line): ⟦'+pt(fx,fy,6)+'⟧','Reflection of the point in the line: ⟦'+pt(rx,ry,6)+'⟧','Parallel line through the point (same a and b): ⟦'+lineEq(...par)+'⟧','Perpendicular line through the point (swap a and b, change one sign): ⟦'+lineEq(...perp)+'⟧'];
   const T=X.css('--teal');return fin({text:'Distance = '+G(d,6),steps:st,info:[['Given line',lineEq(a,b,c)+'   (slope '+slope+')'],['Point is','on the '+(Z(v)===0?'line':v>0?'positive side (ax + by + c > 0)':'negative side (ax + by + c < 0)')],['Closest point on the line',pt(fx,fy,6)],['Reflection of the point',pt(rx,ry,6)],['Parallel line through the point',lineEq(...par)],['Perpendicular line through the point',lineEq(...perp)]],infoTitle:'More about the point and line'},{cards:[['Distance',G(d,5),0,1],['Closest point',pt(fx,fy,4)],['Reflection',pt(rx,ry,4)]],draw:cv=>plane(cv,{lines:[{e:[a,b,c]},{e:perp,c:T,d:1},{e:par,c:X.css('--red'),d:1}],pts:[{x:x0,y:y0,t:'point '+pt(x0,y0,3),up:1},{x:fx,y:fy,c:T,t:'closest '+pt(fx,fy,3)},{x:rx,y:ry,c:X.css('--muted'),t:'mirror image'}],segs:[[0,1,T,2.2,[5,3]],[0,2,X.css('--muted'),1.4,[2,3]]]})})}
  const rows=f.raw('pts').split(/\n+/).map(s=>s.trim()).filter(Boolean),P=[];for(const r of rows){const q=r.split(/[\s,;]+/).filter(Boolean);if(q.length!==2)return 'Each line must hold exactly one pair of numbers, like 3, 4.';const a=M.qIn(q[0].replace(/−/g,'-')),b=M.qIn(q[1].replace(/−/g,'-'));if(!a||!b)return 'Each line must hold two numbers, like 3, 4.';P.push([a.val(),b.val()])}
  if(P.length<3)return 'A polygon needs at least 3 corners. Put one corner on each line.';if(P.length>60)return 'Please use 60 corners or fewer.';
  let s2=0,per=0,cx=0,cy=0;const nP=P.length;for(let i=0;i<nP;i++){const[a,b]=P[i],[c,d]=P[(i+1)%nP],cr=a*d-c*b;s2+=cr;per+=Math.hypot(c-a,d-b);cx+=(a+c)*cr;cy+=(b+d)*cr}
  const area=Math.abs(s2)/2;
  let cross=false;const sg=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));for(let i=0;i<nP&&!cross;i++)for(let j=i+2;j<nP;j++){if(i===0&&j===nP-1)continue;const p1=P[i],p2=P[(i+1)%nP],p3=P[j],p4=P[(j+1)%nP];if(sg(p1,p2,p3)*sg(p1,p2,p4)<0&&sg(p3,p4,p1)*sg(p3,p4,p2)<0){cross=true;break}}
  if(area<1e-12)return cross?'The sides of this shape cross each other (like a bow-tie), so the positive and negative areas cancel out. List the corners in order around the shape, without crossing, and try again.':'These points enclose no area (they lie on one line).';cx/=3*s2;cy/=3*s2;
  const terms=P.map((p,i)=>{const q=P[(i+1)%nP];return '('+G(p[0],4)+' × '+G(q[1],4)+' − '+G(q[0],4)+' × '+G(p[1],4)+')'});
  const st=['Shoelace formula: ⟦Area = 1/2 × |Σ (xᵢ × yᵢ₊₁ − xᵢ₊₁ × yᵢ)|⟧','Add the cross terms going round the corners: '+(nP<=6?terms.join(' + '):'(sum of '+nP+' terms)')+' = '+G(s2,8),'Take half the absolute value: ⟦Area = |'+G(s2,8)+'| / 2 = '+G(area,8)+'⟧','Perimeter = sum of the side lengths = '+G(per,8),'Centroid of the shape: ⟦'+pt(cx,cy,6)+'⟧'+(cross?'. Note: the sides cross each other, so the shoelace area counts overlapping parts with signs. Check the order of your corners.':'')];
  return fin({text:'Area = '+G(area,8)+(cross?' (sides cross: check the order)':''),steps:st,info:[['Number of corners',String(nP)],['Perimeter',G(per,8)],['Centroid',pt(cx,cy,6)],['Corners listed',s2>0?'anticlockwise':'clockwise']],infoTitle:'More about this polygon'},{cards:[['Area',G(area,6),0,1],['Perimeter',G(per,6)],['Corners',String(nP)],['Centroid',pt(cx,cy,4)]],draw:cv=>plane(cv,{poly:P,pts:P.map((p,i)=>({x:p[0],y:p[1],t:String(i+1),c:X.css('--teal')})).concat([{x:cx,y:cy,t:'centroid',up:1}])})})}});
})();

/* ================= FREQUENCY TABLES CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,cvs,tx,line,fin,bars,mkTool,niceStep,table}=X;
const tally=k=>k>40?'…':Array.from({length:Math.ceil(k/5)},(_,i)=>'|'.repeat(Math.min(5,k-i*5))).join(' ');
const pr=v=>G(v,6);
/* histogram (bar area = frequency) and ogive */
const axes=(g,P,L,T,w,h,x0,x1,y1,xl,yl,xt)=>{const st=niceStep(y1/5);g.font='11px Lato,sans-serif';for(let y=0;y<=y1+1e-9;y+=st){const py=T+h-y/y1*h;line(g,L,py,L+w,py,P.line,1);tx(g,G(y,3),L-6,py+4,{c:P.muted,s:11,w:'400',a:'right'})}
 line(g,L,T+h,L+w,T+h,P.text,1.3);line(g,L,T,L,T+h,P.text,1.3);if(xl)tx(g,xl,L+w/2,T+h+34,{c:P.muted,s:11,w:'400'});if(yl)tx(g,yl,12,T-8,{c:P.muted,s:11,w:'400',a:'left'})};
const hist=(cv,R,dens)=>{const{g,W,H,P}=cvs(cv,.62),L=46,T=30,B=40,w=W-L-14,h=H-T-B,x0=R[0].lo,x1=R[R.length-1].hi,vals=R.map(r=>dens?r.f/(r.hi-r.lo):r.f),y1=Math.max(...vals)*1.12||1,sx=x=>L+(x-x0)/(x1-x0)*w;
 axes(g,P,L,T,w,h,x0,x1,y1,'','');tx(g,dens?'Histogram (frequency density)':'Histogram (frequency)',W/2,16,{c:P.text,s:12});
 R.forEach((r,i)=>{const bh=vals[i]/y1*h;g.fillStyle=P.teal;g.fillRect(sx(r.lo),T+h-bh,sx(r.hi)-sx(r.lo),bh);g.strokeStyle=P.surface;g.lineWidth=1.5;g.strokeRect(sx(r.lo),T+h-bh,sx(r.hi)-sx(r.lo),bh)});
 const every=Math.max(1,Math.ceil((R.length+1)/Math.floor(w/44)));[...R.map(r=>r.lo),x1].forEach((x,i)=>{if(i%every===0||i===R.length)tx(g,G(x,4),sx(x),T+h+16,{c:P.text,s:11})})};
const ogive=(cv,R,n,med)=>{const{g,W,H,P}=cvs(cv,.62),L=46,T=30,B=40,w=W-L-14,h=H-T-B,x0=R[0].lo,x1=R[R.length-1].hi,sx=x=>L+(x-x0)/(x1-x0)*w,sy=y=>T+h-y/(n*1.05)*h;
 axes(g,P,L,T,w,h,x0,x1,n*1.05,'','');tx(g,'Cumulative frequency graph (ogive)',W/2,16,{c:P.text,s:12});
 const pts=[[x0,0],...R.map(r=>[r.hi,r.cf])];g.beginPath();pts.forEach((p,i)=>i?g.lineTo(sx(p[0]),sy(p[1])):g.moveTo(sx(p[0]),sy(p[1])));g.strokeStyle=P.teal;g.lineWidth=2.6;g.lineJoin='round';g.stroke();pts.forEach(p=>X.dot(g,sx(p[0]),sy(p[1]),3.5,P.teal));
 if(med!==null){line(g,L,sy(n/2),sx(med),sy(n/2),P.accent,1.6,[5,4]);line(g,sx(med),sy(n/2),sx(med),T+h,P.accent,1.6,[5,4]);X.dot(g,sx(med),sy(n/2),5,P.accent);tx(g,'median ≈ '+G(med,4),sx(med)+(sx(med)>W*.6?-8:8),sy(n/2)-8,{c:P.text,s:11,a:sx(med)>W*.6?'right':'left'})}
 const every=Math.max(1,Math.ceil((R.length+1)/Math.floor(w/44)));pts.forEach((p,i)=>{if(i%every===0||i===pts.length-1)tx(g,G(p[0],4),sx(p[0]),T+h+16,{c:P.text,s:11})})};
/* grouped-data analysis shared by 'grouped' input and 'raw data with class width' */
const grouped=(R,note,exact)=>{R.sort((a,b)=>a.lo-b.lo);for(let i=1;i<R.length;i++)if(R[i].lo<R[i-1].hi-1e-9)return 'Two classes overlap ('+G(R[i-1].lo,4)+' to '+G(R[i-1].hi,4)+' and '+G(R[i].lo,4)+' to '+G(R[i].hi,4)+'). Each value must belong to only one class.';
 let cf=0;R.forEach(r=>{r.mid=(r.lo+r.hi)/2;r.fx=r.f*r.mid;cf+=r.f;r.cf=cf});const n=cf;if(n<=0)return 'The total frequency must be above 0.';
 const sfx=R.reduce((s,r)=>s+r.fx,0),mean=sfx/n,eq=R.every(r=>Math.abs((r.hi-r.lo)-(R[0].hi-R[0].lo))<1e-9),dens=r=>r.f/(r.hi-r.lo),
  pctl=q=>{const t=n*q;let i=R.findIndex(r=>r.cf>=t-1e-12);if(i<0)i=R.length-1;const r=R[i],cb=r.cf-r.f;return r.f===0?r.lo:r.lo+(t-cb)/r.f*(r.hi-r.lo)},
  med=pctl(.5),q1=pctl(.25),q3=pctl(.75),mi=R.reduce((b,r,i)=>dens(r)>dens(R[b])?i:b,0),mc=R[mi];
 let mode;if(eq){const f1=mc.f,f0=mi?R[mi-1].f:0,f2=mi<R.length-1?R[mi+1].f:0,dn=(f1-f0)+(f1-f2);mode=dn===0?mc.mid:mc.lo+(f1-f0)/dn*(mc.hi-mc.lo)}else mode=null;
 const sd=Math.sqrt(Math.max(0,R.reduce((s,r)=>s+r.f*r.mid*r.mid,0)/n-mean*mean)),lab=r=>r.lab||(G(r.lo,5)+' – '+G(r.hi,5)),mcls=R.filter(r=>Math.abs(dens(r)-dens(mc))<1e-12);
 const medc=R.find(r=>r.cf>=n/2-1e-12);
 const head=['Class','Frequency','Midpoint','f × x','Cumulative f','Rel. freq'].concat(eq?[]:['Freq. density']);
 const rows=R.map(r=>[lab(r),pr(r.f),pr(r.mid),pr(r.fx),pr(r.cf),pr(r.f/n)].concat(eq?[]:[pr(dens(r))]));
 const st=['Class midpoint = (lower boundary + upper boundary) / 2. Multiply each midpoint by its frequency to get f × x.','Total frequency: ⟦n = Σf = '+pr(n)+'⟧ and ⟦Σ(f × x) = '+pr(sfx)+'⟧','Estimated mean: ⟦mean = Σ(f × x) / Σf = '+pr(sfx)+' / '+pr(n)+' = '+pr(mean)+'⟧','Median class: the first class where the cumulative frequency reaches n/2 = '+pr(n/2)+' → '+lab(medc)+'.','Estimated median by interpolation: ⟦median = L + ((n/2 − CF) / f) × w = '+pr(med)+'⟧ (L = lower boundary, CF = cumulative frequency before the class, f = its frequency, w = its width)',eq?'Estimated mode: ⟦mode = L + (f₁ − f₀) / ((f₁ − f₀) + (f₁ − f₂)) × w = '+pr(mode)+'⟧':'Classes have different widths, so the modal class is the one with the highest frequency density.'];
 const info=[['Modal class'+(mcls.length>1?'es':''),mcls.map(lab).join(' and ')],['Median class',lab(medc)],['Estimated median',pr(med)],['Lower quartile Q₁ / upper quartile Q₃',pr(q1)+' / '+pr(q3)],['Interquartile range',pr(q3-q1)],['Estimated standard deviation',pr(sd)],...(exact?[['Exact mean from the raw data',pr(exact)]]:[]),...(note?[['Note',note]]:[])];
 const T=X.table(head,rows,{foot:['Total',pr(n),'',pr(sfx),'','1'].concat(eq?[]:[''])});
 return fin({text:'n = '+pr(n)+' · Mean ≈ '+pr(mean)+' · Median ≈ '+pr(med),steps:st,info,infoTitle:'Statistics from the table'},{cards:[['Total (n)',pr(n)],['Est. mean',pr(mean),0,1],['Est. median',pr(med)],['Modal class',lab(mc)]],tbl:T,draw:cv=>hist(cv,R,!eq),draw2:cv=>ogive(cv,R,n,med)})};
const toks=s=>{s=String(s).trim();return(/[,;\n]/.test(s)?s.split(/[,;\n]+/):s.split(/\s+/)).map(x=>x.trim()).filter(Boolean)};
mkTool('frequency-tables-calculator',{cols:1,heads:[{id:'md',label:'What data do you have?',opts:[['raw','A list of values (numbers or categories)'],['grp','Grouped data (class intervals with frequencies)']]}],
 hint:'',
 fields:h=>(h.md||'raw')==='raw'?[['d','Your data: separate values with commas, spaces or new lines','e.g. 3, 5, 5, 6, 7, 7, 7, 9, 10  or  red, blue, red, green','area'],['w','Group into classes of width (optional, numbers only)','e.g. 5','opt']]:
  [['c','One class per line: lower – upper  frequency','0-10 4\n10-20 9\n20-30 15\n30-40 7\n40-50 5','area'],['bd','The classes are','','sel',[['cont','Continuous (0–10, 10–20, …): boundaries are as written'],['disc','Whole-number limits (0–9, 10–19, …): boundaries are 0.5 either side']]]],
 run:(h,f)=>{
  if((h.md||'raw')==='raw'){const t=toks(f.raw('d'));if(!t.length)return null;if(t.length>5000)return 'Please enter 5000 values or fewer.';const nums=t.map(x=>{const q=M.qIn(x.replace(/−/g,'-'));return q?q.val():NaN});const isNum=nums.every(x=>!Number.isNaN(x)),w=f.raw('w');
   if(isNum&&w!==''){const cw=f.n('w');if(!(cw>0))return 'The class width must be a positive number.';const mn=Math.min(...nums),mx=Math.max(...nums),L0=Math.floor(mn/cw+1e-12)*cw,K=Math.floor((mx-L0)/cw+1e-12)+1;if(K>60)return 'That class width would make '+K+' classes. Use a wider class width (up to 60 classes).';
    const R=Array.from({length:K},(_,i)=>({lo:L0+i*cw,hi:L0+(i+1)*cw,f:0}));nums.forEach(v=>{R[Math.min(K-1,Math.floor((v-L0)/cw+1e-12))].f++});R.forEach(r=>r.lab=G(r.lo,5)+' – <'+G(r.hi,5));return grouped(R,'Each class includes its lower boundary but not its upper boundary. Your '+nums.length+' values were grouped into classes of width '+G(cw,5)+'.',nums.reduce((a,b)=>a+b,0)/nums.length)}
   const m=new Map();(isNum?nums.map(String).map((s,i)=>[nums[i],nums[i]]):t.map(x=>[x.toLowerCase(),x])).forEach(([k,v])=>{const e=m.get(k);if(e)e.f++;else m.set(k,{v,f:1,k})});let rows=[...m.values()];
   if(isNum)rows.sort((a,b)=>a.k-b.k);else rows.sort((a,b)=>b.f-a.f);if(rows.length>60)return 'There are '+rows.length+' different values. Enter a class width to group them, or use fewer values.';
   const n=t.length;let c=0;const tb=rows.map(r=>{c+=r.f;return[String(r.v),tally(r.f),String(r.f),pr(r.f/n),X.D(r.f/n*100,2)+'%',String(c),X.D(c/n*100,2)+'%']}),mf=Math.max(...rows.map(r=>r.f)),modes=rows.filter(r=>r.f===mf).map(r=>String(r.v));
   const T=table(['Value','Tally','Frequency','Rel. freq','Percent','Cum. freq','Cum. %'],tb,{hl:i=>rows[i].f===mf,foot:['Total','',String(n),'1','100%','','']});
   const st=['Count how many times each value appears. That count is its frequency, f.','Total: ⟦n = Σf = '+n+'⟧','Relative frequency = f / n, and the percentage = relative frequency × 100.','Cumulative frequency = running total of the frequencies.'];
   const info=[['Number of values',String(n)],['Different values',String(rows.length)],['Mode'+(modes.length>1?'s':''),mf===1&&rows.length>1?'none (every value appears once)':modes.join(', ')+' (appears '+mf+' time'+(mf>1?'s':'')+')']];let cards=[['Values counted',String(n)],['Different values',String(rows.length)],['Mode',mf===1&&rows.length>1?'none':modes.join(', '),0,1]];
   if(isNum){const s=[...nums].sort((a,b)=>a-b),sum=s.reduce((a,b)=>a+b,0),mean=sum/n,med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;st.push('Mean: ⟦Σ(f × x) / n = '+pr(sum)+' / '+n+' = '+pr(mean)+'⟧','Median: the middle value when sorted = '+pr(med));info.push(['Mean',pr(mean)],['Median',pr(med)],['Range',pr(s[n-1]-s[0])+'  ('+pr(s[0])+' to '+pr(s[n-1])+')'],['Sum',pr(sum)]);cards.push(['Mean',pr(mean)],['Median',pr(med)])}
   return fin({text:isNum?'n = '+n+' · Mean = '+pr(nums.reduce((a,b)=>a+b,0)/n)+' · Mode = '+(mf===1&&rows.length>1?'none':modes.join(', ')):'n = '+n+' · Mode = '+modes.join(', '),steps:st,info,infoTitle:'Summary'},{cards,tbl:T,draw:cv=>bars(cv,{l:rows.map(r=>r.v),v:rows.map(r=>r.f),hl:i=>rows[i].f===mf,title:'Frequency of each '+(isNum?'value':'category')+' (orange = mode)',ratio:.6})})}
  const lines=f.raw('c').split(/\n+/).map(s=>s.trim()).filter(Boolean),disc=f.raw('bd')==='disc',R=[];
  for(const ln of lines){const s=ln.replace(/(\d)\s*[-–—]\s*(?=-?[\d.])/g,'$1 ').replace(/\bto\b/gi,' ').replace(/[<>≤≥=:,;x]/gi,' '),q=s.match(/-?\d*\.?\d+(?:e-?\d+)?/gi);if(!q||q.length!==3)return 'Each line needs three numbers: the lower limit, the upper limit and the frequency, like 10-20 9.';
   const[a,b,fr]=q.map(Number);if(!(b>a))return 'In the class "'+ln+'" the upper limit must be larger than the lower limit.';if(fr<0)return 'Frequencies cannot be negative.';
   R.push({lo:disc?a-.5:a,hi:disc?b+.5:b,f:fr,lab:disc?G(a,5)+' – '+G(b,5):G(a,5)+' – '+G(b,5)})}
  if(!R.length)return null;if(R.length>60)return 'Please use 60 classes or fewer.';return grouped(R,disc?'Class boundaries were taken as 0.5 below the lower limit and 0.5 above the upper limit.':'')}});
})();

/* ================= SOUND AND ECHO CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,cvs,tx,line,dot,fin,bars,mkTool,table}=X;
const MAT=[['343','Air at 20 °C (343 m/s)'],['331','Air at 0 °C (331 m/s)'],['1480','Fresh water (1480 m/s)'],['1530','Sea water (1530 m/s)'],['5960','Steel (5960 m/s)'],['c','Another speed (type it in)']];
const vf=(id,h)=>[[id,'Speed of sound in','','selh',MAT],...((h[id]||'343')==='c'?[['v','Speed of sound (m/s)','e.g. 343']]:[])];
const vv=(id,h,f)=>(h[id]||'343')==='c'?f.n('v'):+(h[id]||'343');
const air=T=>331.3*Math.sqrt(1+T/273.15);
const sel=(id,l,op)=>[id,l,'','selh',op];
const echoDraw=(cv,d,t)=>{const{g,W,H,P}=cvs(cv,.42),y1=H*.34,y2=H*.54,xa=58,xb=W-64;
 dot(g,34,H*.3,8,P.teal);line(g,34,H*.3+8,34,H*.62,P.teal,3);line(g,34,H*.62,26,H*.8,P.teal,3);line(g,34,H*.62,42,H*.8,P.teal,3);line(g,34,H*.42,50,H*.38,P.teal,3);
 g.fillStyle=P.muted;g.fillRect(xb+8,H*.12,16,H*.66);for(let i=0;i<6;i++)line(g,xb+8,H*.12+i*H*.11,xb+24,H*.12+i*H*.11+10,P.surface,1.5);
 const arrow=(x1,x2,y,c,dash)=>{line(g,x1,y,x2,y,c,2.6,dash);const s=x2>x1?-1:1;g.fillStyle=c;g.beginPath();g.moveTo(x2,y);g.lineTo(x2+s*10,y-6);g.lineTo(x2+s*10,y+6);g.fill()};
 arrow(xa,xb,y1,P.accent);arrow(xb,xa,y2,P.teal,[7,5]);tx(g,'sound goes out',(xa+xb)/2,y1-8,{c:P.accent,s:12});tx(g,'echo comes back',(xa+xb)/2,y2+18,{c:P.teal,s:12});
 const yb=H*.88;line(g,34,yb,xb+8,yb,P.text,1.4);line(g,34,yb-5,34,yb+5,P.text,1.4);line(g,xb+8,yb-5,xb+8,yb+5,P.text,1.4);tx(g,'distance d = '+G(d,4)+' m   ·   total journey = 2d in '+G(t,4)+' s',W/2,H-3,{c:P.text,s:12})};
const dbBar=(cv,L,tag)=>{const{g,W,H,P}=cvs(cv,.5),a=22,b=W-22,w=b-a,y=70,x=v=>a+Math.max(0,Math.min(140,v))/140*w,gr=g.createLinearGradient(a,0,b,0);gr.addColorStop(0,P.teal);gr.addColorStop(.6,P.accent);gr.addColorStop(1,P.red);
 g.fillStyle=gr;g.fillRect(a,y,w,18);for(let v=0;v<=140;v+=20){line(g,x(v),y+18,x(v),y+24,P.text,1.2);tx(g,String(v),x(v),y+37,{c:P.muted,s:10,w:'400'})}tx(g,'decibels (dB)',W/2,y+56,{c:P.muted,s:11,w:'400'});
 [[30,'whisper'],[60,'talking'],[85,'traffic'],[110,'concert'],[130,'pain']].forEach((r,i)=>{line(g,x(r[0]),y-8,x(r[0]),y,P.muted,1);tx(g,r[1],x(r[0]),y-12-(i%2)*0,{c:P.muted,s:10,w:'400'})});
 if(L>=0&&L<=140){g.fillStyle=P.text;g.beginPath();g.moveTo(x(L),y+20);g.lineTo(x(L)-7,y+32);g.lineTo(x(L)+7,y+32);g.fill();line(g,x(L),y-4,x(L),y+20,P.text,2.4)}tx(g,tag,W/2,24,{c:P.text,s:14})};
const wave=(cv,v,f,vs,vo,dir)=>{const{g,W,H,P}=cvs(cv,.5),R0=H*.075,u=vs/v,xs=W*(dir===0?.42:dir>0?.34:.52),ys=H*.5;let k;
 for(k=6;k>=1;k--){const cx=xs-(dir||0)*u*k*R0,r=k*R0;g.strokeStyle=P.teal;g.globalAlpha=.25+.12*(7-k);g.lineWidth=2;g.beginPath();g.arc(cx,ys,r,0,7);g.stroke()}g.globalAlpha=1;
 dot(g,xs,ys,7,P.accent);tx(g,'source'+(dir?(dir>0?' →':' ←'):''),xs,ys+24,{c:P.text,s:12});const ox=W-40;dot(g,ox,ys,7,P.red);tx(g,'observer'+(vo?(vo>0?' ←':' →'):''),ox,ys+24,{c:P.text,s:12,a:'center'});
 tx(g,'wavefronts are bunched together in front of a moving source',W/2,18,{c:P.muted,s:11,w:'400'})};
mkTool('sound-echo-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['echo','Echoes: distance, depth or time'],['speed','Speed of sound at a temperature'],['thunder','Thunderstorm distance'],['doppler','Doppler effect (moving source or observer)'],['db','Sound level in decibels'],['pipe','Resonance in pipes'],['beat','Beat frequency']]}],
 hint:'',
 fields:h=>{const md=h.md||'echo';
  if(md==='echo'){const fd=h.fe||'d';return[sel('fe','What do you want to find?',[['d','Distance (or depth) from the echo time'],['t','Time for an echo from a known distance'],['v','Speed of sound from distance and echo time']]),...(fd==='v'?[]:vf('me',h)),...(fd==='d'?[['t','Time from the sound to the echo','e.g. 0.5'],['tu','Time unit','','sel',[['s','seconds'],['ms','milliseconds']]]]:fd==='t'?[['d','Distance to the surface (m)','e.g. 85']]:[['d','Distance to the surface (m)','e.g. 85'],['t','Time from the sound to the echo (s)','e.g. 0.5']])]}
  if(md==='speed')return[['T','Air temperature','e.g. 20'],['tu','Unit','','sel',[['C','°C'],['F','°F'],['K','K']]],['D','Distance for travel time (m, optional)','e.g. 1000','opt']];
  if(md==='thunder')return[['t','Seconds between the lightning flash and the thunder','e.g. 6'],['T','Air temperature in °C (optional, default 20)','e.g. 20','opt']];
  if(md==='doppler'){const ds=h.ds||'rest',dobs=h.dobs||'rest';return[['f','Frequency of the source (Hz)','e.g. 440'],...vf('mv',h),sel('ds','The source is',[['rest','at rest'],['toward','moving toward the observer'],['away','moving away from the observer']]),...(ds==='rest'?[]:[['vs','Source speed (m/s)','e.g. 30']]),sel('dobs','The observer is',[['rest','at rest'],['toward','moving toward the source'],['away','moving away from the source']]),...(dobs==='rest'?[]:[['vo','Observer speed (m/s)','e.g. 10']])]}
  if(md==='db'){const k=h.kd||'lvl';return[sel('kd','What do you know?',[['lvl','Intensity (W/m²): find the decibel level'],['int','Decibel level: find the intensity'],['dist','A level at one distance: find it at another'],['pow','Source power: find intensity and level at a distance'],['add','Several sounds together: find the combined level']]),
   ...(k==='lvl'?[['I','Sound intensity (W/m²)','e.g. 1e-5']]:k==='int'?[['L','Sound level (dB)','e.g. 85']]:k==='dist'?[['L1','Level at the first distance (dB)','e.g. 90'],['r1','First distance (m)','e.g. 1'],['r2','Second distance (m)','e.g. 10']]:k==='pow'?[['P','Power of the source (W)','e.g. 0.1'],['r','Distance from the source (m)','e.g. 5']]:[['L1','First sound (dB)','e.g. 80'],['L2','Second sound (dB)','e.g. 80'],['L3','Third sound (dB, optional)','e.g. 70','opt']])]}
  if(md==='pipe'){const k=h.kp||'f';return[sel('kp','What do you want to find?',[['f','The resonant frequencies of a pipe'],['L','The length of pipe for a given frequency']]),['ty','Type of pipe','','sel',[['open','Open at both ends'],['closed','Closed at one end']]]  ,...vf('mp',h),...(k==='f'?[['L','Length of the pipe (m)','e.g. 0.5']]:[['f','Frequency (Hz)','e.g. 440'],['n','Harmonic number (closed pipes: odd only)','e.g. 1']])]}
  return[['f1','First frequency (Hz)','e.g. 440'],['f2','Second frequency (Hz)','e.g. 444']]},
 run:(h,f)=>{const md=h.md||'echo';
  if(md==='echo'){const fd=h.fe||'d';let v,d,t;
   if(fd!=='v'){v=vv('me',h,f);if(!(v>0))return 'The speed of sound must be a positive number.'}
   if(fd==='d'){t=f.n('t');if(f.raw('tu')==='ms')t/=1000;if(!(t>0))return 'The time must be a positive number.';d=v*t/2}
   else if(fd==='t'){d=f.n('d');if(!(d>0))return 'The distance must be a positive number.';t=2*d/v}
   else{d=f.n('d');t=f.n('t');if(!(d>0&&t>0))return 'Distance and time must be positive numbers.';v=2*d/t}
   const dmin=v*.1/2,st=['The sound travels to the surface and back, so the total journey is twice the distance: ⟦2d = v × t⟧',fd==='d'?'Rearrange: ⟦d = v × t / 2 = '+G(v,5)+' × '+G(t,5)+' / 2 = '+G(d,5)+' m⟧':fd==='t'?'Rearrange: ⟦t = 2d / v = 2 × '+G(d,5)+' / '+G(v,5)+' = '+G(t,5)+' s⟧':'Rearrange: ⟦v = 2d / t = 2 × '+G(d,5)+' / '+G(t,5)+' = '+G(v,5)+' m/s⟧'];
   return fin({text:fd==='d'?'Distance = '+G(d,5)+' m':fd==='t'?'Echo time = '+G(t,5)+' s':'Speed of sound = '+G(v,5)+' m/s',steps:st,info:[['Distance to the surface',G(d,5)+' m  ('+G(d*3.28084,5)+' ft)'],['Echo time',G(t,5)+' s'],['Speed of sound used',G(v,5)+' m/s'],['Shortest distance for a separate echo','About '+G(dmin,4)+' m at this speed. The ear needs a gap of about 0.1 s to hear the echo as separate.']],infoTitle:'More about this echo'},
    {cards:[['Distance d',G(d,5)+' m',0,fd==='d'],['Echo time t',G(t,5)+' s',0,fd==='t'],['Speed v',G(v,5)+' m/s',0,fd==='v']],draw:cv=>echoDraw(cv,d,t)})}
  if(md==='speed'){let T=f.n('T');const u=f.raw('tu');if(u==='F')T=(T-32)*5/9;else if(u==='K')T-=273.15;if(T<=-273.15)return 'That is below absolute zero. Enter a higher temperature.';if(T>1500)return 'Please use an air temperature below 1500 °C.';
   const v=air(T),va=331.3+.606*T,Dd=f.raw('D')===''?null:f.n('D'),st=['Speed of sound in air: ⟦v = 331.3 × √(1 + T / 273.15)⟧ (T in °C)','Substitute: ⟦v = 331.3 × √(1 + '+G(T,5)+' / 273.15) = '+G(v,6)+' m/s⟧','The common approximation ⟦v ≈ 331.3 + 0.606 × T = '+G(va,6)+' m/s⟧ is accurate near normal temperatures.'];
   const info=[['Temperature used',G(T,5)+' °C'],['Speed in km/h',G(v*3.6,5)],['Speed in mph',G(v*2.236936,5)],['Approximation (331.3 + 0.606 T)',G(va,6)+' m/s']];if(Dd!==null){if(!(Dd>=0))return 'The distance cannot be negative.';info.push(['Time to travel '+G(Dd,5)+' m',G(Dd/v,5)+' s']);st.push('Travel time: ⟦t = d / v = '+G(Dd,5)+' / '+G(v,5)+' = '+G(Dd/v,5)+' s⟧')}
   return fin({text:'Speed of sound = '+G(v,5)+' m/s',steps:st,info,infoTitle:'More about this speed',check:['Sound is faster in warm air because the molecules move faster.']},{cards:[['Speed',G(v,5)+' m/s',0,1],['km/h',G(v*3.6,5)],['mph',G(v*2.236936,5)]],draw:cv=>X.plot(cv,[{f:t=>air(t)}],[{x:T,y:v,t:G(v,4)+' m/s at '+G(T,3)+' °C'}],X.domain([T-50,T+50,T]))})}
  if(md==='thunder'){const t=f.n('t');if(!(t>0))return 'The time must be a positive number of seconds.';const T=f.raw('T')===''?20:f.n('T');if(T<=-273.15)return 'That is below absolute zero.';const v=f.raw('T')===''?343:air(T),d=v*t;
   return fin({text:'Distance = '+G(d/1000,4)+' km',steps:['Light reaches you almost instantly, so the delay is the time for the sound to travel.','Speed of sound: ⟦v = '+G(v,5)+' m/s⟧'+(f.raw('T')===''?' (air at 20 °C)':' (air at '+G(T,4)+' °C)'),'Distance: ⟦d = v × t = '+G(v,5)+' × '+G(t,5)+' = '+G(d,6)+' m⟧'],info:[['In metres',G(d,6)+' m'],['In kilometres',G(d/1000,5)+' km'],['In miles',G(d/1609.344,5)+' miles'],['Rule of thumb','About 3 seconds per kilometre, or 5 seconds per mile.']],infoTitle:'More about the storm distance'},
    {cards:[['Kilometres',G(d/1000,4),0,1],['Miles',G(d/1609.344,4)],['Metres',G(d,5)]]})}
  if(md==='doppler'){const fs=f.n('f'),v=vv('mv',h,f),ds=h.ds||'rest',dobs=h.dobs||'rest',vs=ds==='rest'?0:f.n('vs'),vo=dobs==='rest'?0:f.n('vo');if(!(fs>0)||!(v>0))return 'The frequency and the speed of sound must be positive numbers.';if(vs<0||vo<0)return 'Speeds must be zero or positive. Use the “toward” and “away” choices for direction.';if(vs>=v)return 'The source must move slower than the speed of sound ('+G(v,5)+' m/s). A faster source makes a shock wave instead of a normal Doppler shift.';
   const num=dobs==='toward'?v+vo:dobs==='away'?v-vo:v,den=ds==='toward'?v-vs:ds==='away'?v+vs:v;if(num<=0)return 'The observer is moving away at or above the speed of sound, so the sound never catches up.';const fo=fs*num/den,df=fo-fs,wl=den/fs;
   const st=['Doppler formula: ⟦f′ = f × (v ± vₒ) / (v ∓ vₛ)⟧','Observer '+(dobs==='toward'?'moving toward: add vₒ on top':dobs==='away'?'moving away: subtract vₒ on top':'at rest: top is just v')+'. Source '+(ds==='toward'?'moving toward: subtract vₛ underneath':ds==='away'?'moving away: add vₛ underneath':'at rest: bottom is just v')+'.','Substitute: ⟦f′ = '+G(fs,5)+' × '+G(num,5)+' / '+G(den,5)+' = '+G(fo,6)+' Hz⟧'];
   return fin({text:'Observed frequency = '+G(fo,6)+' Hz',steps:st,info:[['Change in frequency',(df>=0?'+':'')+G(df,5)+' Hz  ('+(df>=0?'+':'')+G(df/fs*100,4)+'%)'],['Pitch heard',Math.abs(df)<1e-9?'unchanged':df>0?'higher than the source':'lower than the source'],['Wavelength in front of the source (v ∓ vₛ) / f',G(wl,5)+' m'],['Original wavelength v / f',G(v/fs,5)+' m']],infoTitle:'More about this shift'},{cards:[['Source f',G(fs,5)+' Hz'],['Observed f′',G(fo,6)+' Hz',0,1],['Shift',(df>=0?'+':'')+G(df,4)+' Hz']],draw:cv=>wave(cv,v,fs,vs,dobs==='toward'?1:dobs==='away'?-1:0,ds==='toward'?1:ds==='away'?-1:0)})}
  if(md==='db'){const k=h.kd||'lvl',I0=1e-12;let L,tag,st,info=[],text;
   if(k==='lvl'){const I=f.n('I');if(!(I>0))return 'The intensity must be a positive number. You can type 1e-5 for 0.00001.';L=10*Math.log10(I/I0);st=['Sound level: ⟦L = 10 × log₁₀(I / I₀)⟧ where I₀ = 10⁻¹² W/m² is the quietest sound we can hear','Substitute: ⟦L = 10 × log₁₀('+G(I,5)+' / 10⁻¹²) = '+G(L,5)+' dB⟧'];text='Sound level = '+G(L,5)+' dB'}
   else if(k==='int'){L=f.n('L');const I=I0*Math.pow(10,L/10);st=['Rearrange the decibel formula: ⟦I = I₀ × 10^(L / 10)⟧','Substitute: ⟦I = 10⁻¹² × 10^('+G(L,5)+' / 10) = '+G(I,5)+' W/m²⟧'];text='Intensity = '+G(I,5)+' W/m²';info.push(['Compared with the quietest audible sound',G(I/I0,5)+' times as intense'])}
   else if(k==='dist'){const L1=f.n('L1'),r1=f.n('r1'),r2=f.n('r2');if(!(r1>0&&r2>0))return 'Distances must be positive numbers.';L=L1-20*Math.log10(r2/r1);st=['Intensity follows the inverse-square law, so the level changes by ⟦ΔL = −20 × log₁₀(r₂ / r₁)⟧','Substitute: ⟦L₂ = '+G(L1,5)+' − 20 × log₁₀('+G(r2,5)+' / '+G(r1,5)+') = '+G(L,5)+' dB⟧'];text='Level at '+G(r2,5)+' m = '+G(L,5)+' dB';info.push(['Change in level',G(L-L1,5)+' dB'],['Rule of thumb','Doubling the distance lowers the level by about 6 dB.'])}
   else if(k==='pow'){const P=f.n('P'),r=f.n('r');if(!(P>0&&r>0))return 'Power and distance must be positive numbers.';const I=P/(4*Math.PI*r*r);L=10*Math.log10(I/I0);st=['Sound spreads over a sphere of area 4πr²: ⟦I = P / (4πr²) = '+G(P,5)+' / (4π × '+G(r,5)+'²) = '+G(I,5)+' W/m²⟧','Level: ⟦L = 10 × log₁₀(I / I₀) = '+G(L,5)+' dB⟧'];text='Level = '+G(L,5)+' dB';info.push(['Intensity',G(I,5)+' W/m²'])}
   else{const a=[f.n('L1'),f.n('L2')];if(f.raw('L3')!=='')a.push(f.n('L3'));L=10*Math.log10(a.reduce((s,x)=>s+Math.pow(10,x/10),0));st=['Decibels cannot simply be added. Convert each level to intensity, add, then convert back:','⟦L = 10 × log₁₀(10^(L₁/10) + 10^(L₂/10)'+(a.length>2?' + 10^(L₃/10)':'')+')⟧','Substitute: ⟦L = '+G(L,6)+' dB⟧'];text='Combined level = '+G(L,5)+' dB';info.push(['Note','Two equal sounds add only 3 dB, not double the number.'])}
   const adv=L>=85?'At or above 85 dB, long exposure can damage hearing.':L>=70?'Loud, but generally safe for short periods.':'Within a comfortable range.';
   return fin({text,steps:st,info:[...info,['Compared with a normal conversation (60 dB)',(L>=60?'about '+G(Math.pow(2,(L-60)/10),3)+' times as loud':'about '+G(Math.pow(2,(L-60)/10),3)+' times as loud (quieter)')+' to the ear'],['Hearing advice',adv]],infoTitle:'More about this level'},{cards:[['Level',G(L,5)+' dB',0,1],['Typical match',L<20?'near silence':L<40?'quiet room':L<65?'conversation':L<85?'busy street':L<105?'heavy traffic':L<125?'rock concert':'pain threshold']],draw:cv=>dbBar(cv,L,'Sound level: '+G(L,4)+' dB')})}
  if(md==='pipe'){const k=h.kp||'f',ty=f.raw('ty'),v=vv('mp',h,f);if(!(v>0))return 'The speed of sound must be positive.';
   if(k==='f'){const Lp=f.n('L');if(!(Lp>0))return 'The length must be a positive number of metres.';const ns=ty==='open'?[1,2,3,4,5,6]:[1,3,5,7,9,11],c=ty==='open'?2:4,fr=ns.map(n=>n*v/(c*Lp));
    const T=table(['Harmonic','Frequency (Hz)','Wavelength (m)'],ns.map((n,i)=>[n+(n===1?' (fundamental)':''),G(fr[i],5),G(v/fr[i],5)]));
    return fin({text:'Fundamental = '+G(fr[0],5)+' Hz',steps:['Speed of sound: ⟦v = '+G(v,5)+' m/s⟧, length ⟦L = '+G(Lp,5)+' m⟧',ty==='open'?'A pipe open at both ends has an antinode at each end, so ⟦fₙ = n × v / (2L)⟧ for n = 1, 2, 3, …':'A pipe closed at one end has a node at the closed end and an antinode at the open end, so ⟦fₙ = n × v / (4L)⟧ for odd n = 1, 3, 5, …','Fundamental: ⟦f₁ = '+G(v,5)+' / ('+c+' × '+G(Lp,5)+') = '+G(fr[0],6)+' Hz⟧'],info:[['Which harmonics',ty==='open'?'All whole-number harmonics':'Odd harmonics only (1, 3, 5, …)'],['Fundamental wavelength',G(v/fr[0],5)+' m  ('+(ty==='open'?'2L':'4L')+')']],infoTitle:'About these resonances'},{cards:[['Fundamental',G(fr[0],5)+' Hz',0,1],['Next',G(fr[1],5)+' Hz'],['Wavelength',G(v/fr[0],4)+' m']],tbl:T,draw:cv=>bars(cv,{l:ns.map(n=>'n='+n),v:fr,title:'Resonant frequencies (Hz)',ratio:.55})})}
   const fq=f.n('f'),n=f.n('n');if(!(fq>0))return 'The frequency must be positive.';if(!Number.isInteger(n)||n<1)return 'The harmonic number must be a whole number, 1 or more.';if(ty==='closed'&&n%2===0)return 'A pipe closed at one end only supports odd harmonics (1, 3, 5, …).';
   const c=ty==='open'?2:4,Lp=n*v/(c*fq);return fin({text:'Length = '+G(Lp,5)+' m',steps:['Rearrange '+(ty==='open'?'⟦fₙ = n × v / (2L)⟧':'⟦fₙ = n × v / (4L)⟧')+' for the length: ⟦L = n × v / ('+c+' × f)⟧','Substitute: ⟦L = '+n+' × '+G(v,5)+' / ('+c+' × '+G(fq,5)+') = '+G(Lp,6)+' m⟧'],info:[['In centimetres',G(Lp*100,5)+' cm'],['Wavelength',G(v/fq,5)+' m']],infoTitle:'More about this pipe'},{cards:[['Length',G(Lp,5)+' m',0,1],['Centimetres',G(Lp*100,5)]]})}
  const f1=f.n('f1'),f2=f.n('f2');if(!(f1>0&&f2>0))return 'Both frequencies must be positive numbers.';const fb=Math.abs(f1-f2);
  return fin({text:fb===0?'No beats: the frequencies are equal':'Beat frequency = '+G(fb,5)+' Hz',steps:['Two close frequencies interfere, and the loudness rises and falls at the difference: ⟦f_beat = |f₁ − f₂| = |'+G(f1,5)+' − '+G(f2,5)+'| = '+G(fb,5)+' Hz⟧',fb>0?'Time between loud pulses: ⟦T = 1 / f_beat = '+G(1/fb,5)+' s⟧':'The two sounds are identical.','Pitch you hear is about the average: ⟦(f₁ + f₂) / 2 = '+G((f1+f2)/2,6)+' Hz⟧'],info:[['Beats per minute',G(fb*60,5)],['Beats are clearly heard when','the two frequencies differ by less than about 15 Hz']],infoTitle:'More about these beats'},{cards:[['Beat frequency',G(fb,5)+' Hz',0,1],['Beat period',fb>0?G(1/fb,5)+' s':'none'],['Heard pitch',G((f1+f2)/2,6)+' Hz']]})}});
})();

/* ================= ELECTRIC CIRCUITS CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,sub,cvs,tx,line,dot,fin,mkTool,list}=X;
const RN=i=>'R'+sub(i),R=(i,r)=>({t:'R',i,r}),S=(...c)=>({t:'S',c}),Pp=(...c)=>({t:'P',c});
const Rv=n=>n.t==='R'?n.r:n.t==='S'?n.c.reduce((s,c)=>s+Rv(c),0):1/n.c.reduce((s,c)=>s+1/Rv(c),0);
const flow=(n,I)=>{n.I=I;n.V=I*Rv(n);if(n.t==='S')n.c.forEach(c=>flow(c,I));else if(n.t==='P')n.c.forEach(c=>flow(c,n.V/Rv(c)))};
const nm=(n,top)=>n.t==='R'?RN(n.i):(top?'':'(')+n.c.map(c=>nm(c)).join(n.t==='S'?' + ':' ∥ ')+(top?'':')');
const walk=(n,out)=>{if(n.t==='R')return;n.c.forEach(c=>walk(c,out));const p=n.c.map(c=>G(Rv(c),5));out.push(nm(n,1)+(n.t==='S'?' = '+p.join(' + '):' = 1 / (1/'+p.join(' + 1/')+')')+' = '+G(Rv(n),6)+' Ω')};
const leaves=(n,a=[])=>{if(n.t==='R')a.push(n);else n.c.forEach(c=>leaves(c,a));return a};
const lay=(n,fl)=>{if(n.t==='R')return n.L={w:92,h:fl?68:50};const L=n.c.map(c=>lay(c,fl));return n.L=n.t==='S'?{w:L.reduce((s,l)=>s+l.w,0),h:Math.max(...L.map(l=>l.h))}:{w:Math.max(...L.map(l=>l.w))+30,h:L.reduce((s,l)=>s+l.h,0)}};
const draw=(g,P,n,x,yc,fl)=>{const w=n.L.w,h=n.L.h;
 if(n.t==='R'){line(g,x,yc,x+w,yc,P.text,2);g.fillStyle=P.surface;g.strokeStyle=P.teal;g.lineWidth=2.4;g.fillRect(x+16,yc-12,w-32,24);g.strokeRect(x+16,yc-12,w-32,24);
  tx(g,RN(n.i)+' = '+G(n.r,3)+' Ω',x+w/2,yc-18,{c:P.text,s:11});if(fl)tx(g,G(n.I,3)+' A · '+G(n.V,3)+' V',x+w/2,yc+28,{c:P.accent,s:11});return}
 if(n.t==='S'){let cx=x;n.c.forEach(c=>{draw(g,P,c,cx,yc,fl);cx+=c.L.w});return}
 let top=yc-h/2,first=null,last=null;n.c.forEach(c=>{const cy=top+c.L.h/2;if(first===null)first=cy;last=cy;line(g,x+9,cy,x+15,cy,P.text,2);draw(g,P,c,x+15,cy,fl);line(g,x+15+c.L.w,cy,x+w-9,cy,P.text,2);top+=c.L.h});
 line(g,x+9,first,x+9,last,P.text,2);line(g,x+w-9,first,x+w-9,last,P.text,2);line(g,x,yc,x+9,yc,P.text,2);line(g,x+w-9,yc,x+w,yc,P.text,2)};
const circuit=(cv,tree,V,fl)=>{const L=lay(tree,fl),W0=cv.parentNode.clientWidth||340,sc=Math.min(1,(W0-70)/L.w),ratio=Math.min(1.1,Math.max(.36,(L.h*sc+70)/W0)),{g,W,H,P}=cvs(cv,ratio);
 g.save();g.translate((W-L.w*sc)/2,H/2+4);g.scale(sc,sc);line(g,-14,0,0,0,P.text,2);line(g,L.w,0,L.w+14,0,P.text,2);draw(g,P,tree,0,0,fl);dot(g,-14,0,4,P.red);dot(g,L.w+14,0,4,P.red);g.restore();
 tx(g,V!==null?'Supply: '+G(V,4)+' V across the whole circuit':'Circuit diagram (add a supply voltage to see every current and voltage)',W/2,16,{c:P.text,s:12})};
const sel=(id,l,op)=>[id,l,'','selh',op];
const MAT=[['1.68e-8','Copper (1.68 × 10⁻⁸ Ω·m)'],['2.65e-8','Aluminium (2.65 × 10⁻⁸ Ω·m)'],['1.59e-8','Silver (1.59 × 10⁻⁸ Ω·m)'],['2.44e-8','Gold (2.44 × 10⁻⁸ Ω·m)'],['9.71e-8','Iron (9.71 × 10⁻⁸ Ω·m)'],['5.60e-8','Tungsten (5.60 × 10⁻⁸ Ω·m)'],['4.9e-7','Constantan (4.9 × 10⁻⁷ Ω·m)'],['1.10e-6','Nichrome (1.10 × 10⁻⁶ Ω·m)'],['3.5e-5','Carbon, graphite (3.5 × 10⁻⁵ Ω·m)'],['c','Another material (type ρ)']];
const supply=(f)=>{if(f.raw('V')==='')return{V:null};const v=f.n('V');if(v===null||!(v>0))return{err:'The supply voltage must be a positive number (or leave it empty).'};return{V:v}};
const rows=(tree,V)=>leaves(tree).map(l=>[RN(l.i)+' = '+G(l.r,5)+' Ω',G(l.I,4)+' A · '+G(l.V,4)+' V · '+G(l.I*l.V,4)+' W']);
const full=(tree,V,steps,text,extra,note)=>{const Rt=Rv(tree);const r={text,steps,info:[...(V!==null?[['Total current',G(V/Rt,5)+' A'],['Total power',G(V*V/Rt,5)+' W'],...rows(tree,V).map(x=>[x[0],x[1]])]:[]),...(extra||[])],infoTitle:V!==null?'Current, voltage and power in each resistor':'More about this circuit'};if(note)r.check=[note];
 return fin(r,{cards:[['Total resistance',G(Rt,5)+' Ω',0,1],...(V!==null?[['Total current',G(V/Rt,4)+' A'],['Total power',G(V*V/Rt,4)+' W']]:[])],draw:leaves(tree).length<=8?cv=>circuit(cv,tree,V,V!==null):undefined})};
mkTool('electric-circuits-calculator',{cols:1,heads:[{id:'md',label:'What do you want to do?',opts:[['ser','Resistors in series'],['par','Resistors in parallel'],['mix','Mixed series and parallel network'],['vd','Voltage divider'],['cd','Current divider'],['emf','Battery with internal resistance'],['res','Resistance of a wire (resistivity)']]}],hint:'',
 fields:h=>{const md=h.md||'ser',V=['V','Supply voltage across the circuit (V, optional)','e.g. 12','opt'];
  if(md==='ser'||md==='par')return[['r','Resistances in ohms: separate with commas','e.g. 10, 20, 30','text'],V];
  if(md==='mix'){const k=h.km||'a';return[sel('km','Circuit layout',[['a','R₁ in series with (R₂ in parallel with R₃)'],['b','(R₁ in series with R₂) in parallel with R₃'],['c','(R₁ ∥ R₂) in series with (R₃ ∥ R₄)'],['d','(R₁ + R₂) ∥ (R₃ + R₄)']]),['r1','R₁ (Ω)','e.g. 10'],['r2','R₂ (Ω)','e.g. 20'],['r3','R₃ (Ω)','e.g. 30'],...(k==='c'||k==='d'?[['r4','R₄ (Ω)','e.g. 40']]:[]),V]}
  if(md==='vd'){const k=h.kv||'out';return[sel('kv','What do you want to find?',[['out','The output voltage'],['r2','R₂ for a target output voltage'],['r1','R₁ for a target output voltage']]),['Vin','Input voltage Vin (V)','e.g. 12'],...(k==='out'?[['r1','R₁ (Ω), the top resistor','e.g. 10000'],['r2','R₂ (Ω), the bottom resistor','e.g. 5000'],['rl','Load resistance across R₂ (Ω, optional)','e.g. 20000','opt']]:k==='r2'?[['r1','R₁ (Ω)','e.g. 10000'],['Vo','Target output voltage (V)','e.g. 3.3']]:[['r2','R₂ (Ω)','e.g. 5000'],['Vo','Target output voltage (V)','e.g. 3.3']])]}
  if(md==='cd')return[['It','Total current entering (A)','e.g. 3'],['r1','R₁ (Ω)','e.g. 10'],['r2','R₂ (Ω)','e.g. 20']];
  if(md==='emf'){const k=h.ke||'a';return[sel('ke','What do you want to find?',[['a','Current, terminal voltage and power'],['r','The internal resistance from a measurement']]),['E','EMF of the battery (V)','e.g. 12'],...(k==='a'?[['ri','Internal resistance r (Ω)','e.g. 0.5'],['Rl','External resistance R (Ω)','e.g. 5.5']]:[['Vt','Terminal voltage measured with the load (V)','e.g. 11.4'],['Rl','External resistance R (Ω)','e.g. 10']])]}
  const k=h.kr||'R',mt=h.mt||MAT[0][0];return[sel('kr','What do you want to find?',[['R','Resistance of a wire'],['L','Length of wire for a target resistance']]),sel('mt','Material',MAT),...(mt==='c'?[['rho','Resistivity ρ (Ω·m)','e.g. 1.68e-8']]:[]),sel('cs','Cross-section given as',[['dia','Diameter of a round wire (mm)'],['area','Cross-sectional area (mm²)']]),['q',(h.cs||'dia')==='area'?'Cross-sectional area (mm²)':'Diameter (mm)','e.g. 0.5'],...(k==='R'?[['L','Length (m)','e.g. 100']]:[['Rt','Target resistance (Ω)','e.g. 10']])]},
 run:(h,f)=>{const md=h.md||'ser';
  if(md==='ser'||md==='par'){const a=list(f.raw('r'));if(!a)return 'Enter numbers separated by commas, like 10, 20, 30.';if(a.length<2)return 'Enter at least two resistances.';if(a.length>20)return 'Please use 20 resistances or fewer.';if(a.some(x=>!(x>0)))return 'Every resistance must be a positive number.';const sp=supply(f);if(sp.err)return sp.err;
   const tree=(md==='ser'?S:Pp)(...a.map((r,i)=>R(i+1,r)));const Rt=Rv(tree);if(sp.V!==null)flow(tree,sp.V/Rt);const p=a.map(x=>G(x,5));
   const st=md==='ser'?['The same current flows through every resistor, and the resistances add: ⟦R_total = R₁ + R₂ + R₃ + …⟧','Substitute: ⟦R_total = '+p.join(' + ')+' = '+G(Rt,6)+' Ω⟧']:['Every resistor has the same voltage across it, and the conductances add: ⟦1 / R_total = 1/R₁ + 1/R₂ + 1/R₃ + …⟧','Substitute: ⟦1 / R_total = '+p.map(x=>'1/'+x).join(' + ')+' = '+G(1/Rt,6)+'⟧','So ⟦R_total = '+G(Rt,6)+' Ω⟧'];
   if(sp.V!==null){const It=sp.V/Rt;st.push('Total current: ⟦I = V / R_total = '+G(sp.V,5)+' / '+G(Rt,6)+' = '+G(It,6)+' A⟧',md==='ser'?'Each voltage drop is I × R. They add up to the supply voltage.':'Each branch current is V / R. They add up to the total current.')}
   return full(tree,sp.V,st,'Total resistance = '+G(Rt,6)+' Ω',[['Smallest / largest resistor',G(Math.min(...a),5)+' / '+G(Math.max(...a),5)+' Ω']],md==='ser'?'Check: the total is larger than the biggest single resistor.':'Check: the total ('+G(Rt,5)+' Ω) is smaller than the smallest single resistor ('+G(Math.min(...a),5)+' Ω).')}
  if(md==='mix'){const k=h.km||'a',r=['r1','r2','r3','r4'].slice(0,k==='c'||k==='d'?4:3).map(f.n);if(r.some(x=>!(x>0)))return 'Every resistance must be a positive number.';const sp=supply(f);if(sp.err)return sp.err;
   const[a,b,c,d]=r.map((x,i)=>R(i+1,x)),tree=k==='a'?S(a,Pp(b,c)):k==='b'?Pp(S(a,b),c):k==='c'?S(Pp(a,b),Pp(c,d)):Pp(S(a,b),S(c,d)),Rt=Rv(tree);if(sp.V!==null)flow(tree,sp.V/Rt);const st=['Work from the inside out: combine series with ⟦R = R₁ + R₂⟧ and parallel with ⟦1 / R = 1/R₁ + 1/R₂⟧'];walk(tree,st);
   if(sp.V!==null)st.push('Total current: ⟦I = V / R_total = '+G(sp.V,5)+' / '+G(Rt,6)+' = '+G(sp.V/Rt,6)+' A⟧','Then split the current: in series every part carries the same current; in parallel the voltage is shared and each branch current is V / R.');
   return full(tree,sp.V,st,'Total resistance = '+G(Rt,6)+' Ω',[['Layout',nm(tree,1)]])}
  if(md==='vd'){const k=h.kv||'out',Vin=f.n('Vin');if(!(Vin>0))return 'The input voltage must be a positive number.';let r1,r2,Vo,RL=null,st;
   if(k==='out'){r1=f.n('r1');r2=f.n('r2');if(!(r1>0&&r2>0))return 'Both resistances must be positive numbers.';if(f.raw('rl')!==''){RL=f.n('rl');if(!(RL>0))return 'The load resistance must be a positive number (or leave it empty).'}const r2e=RL===null?r2:r2*RL/(r2+RL);Vo=Vin*r2e/(r1+r2e);
    st=['Voltage divider: ⟦Vout = Vin × R₂ / (R₁ + R₂)⟧','Substitute: ⟦Vout = '+G(Vin,5)+' × '+G(r2,5)+' / ('+G(r1,5)+' + '+G(r2,5)+') = '+G(Vin*r2/(r1+r2),6)+' V⟧'];if(RL!==null)st.push('With the load across R₂, use the parallel combination in place of R₂: ⟦R₂ ∥ RL = '+G(r2e,6)+' Ω⟧ and ⟦Vout = '+G(Vo,6)+' V⟧')}
   else{Vo=f.n('Vo');if(!(Vo>0&&Vo<Vin))return 'The target output must be above 0 and below the input voltage.';if(k==='r2'){r1=f.n('r1');if(!(r1>0))return 'R₁ must be a positive number.';r2=r1*Vo/(Vin-Vo);st=['Rearrange ⟦Vout = Vin × R₂ / (R₁ + R₂)⟧ for R₂: ⟦R₂ = R₁ × Vout / (Vin − Vout)⟧','Substitute: ⟦R₂ = '+G(r1,5)+' × '+G(Vo,5)+' / ('+G(Vin,5)+' − '+G(Vo,5)+') = '+G(r2,6)+' Ω⟧']}else{r2=f.n('r2');if(!(r2>0))return 'R₂ must be a positive number.';r1=r2*(Vin-Vo)/Vo;st=['Rearrange for R₁: ⟦R₁ = R₂ × (Vin − Vout) / Vout⟧','Substitute: ⟦R₁ = '+G(r2,5)+' × ('+G(Vin,5)+' − '+G(Vo,5)+') / '+G(Vo,5)+' = '+G(r1,6)+' Ω⟧']}}
   const I=Vin/(r1+(RL===null?r2:r2*RL/(r2+RL))),v1=Vin-Vo;
   return fin({text:k==='out'?'Vout = '+G(Vo,5)+' V':(k==='r2'?'R₂ = '+G(r2,6):'R₁ = '+G(r1,6))+' Ω',steps:st,info:[['R₁ / R₂',G(r1,6)+' Ω / '+G(r2,6)+' Ω'],['Output voltage',G(Vo,6)+' V  ('+G(Vo/Vin*100,4)+'% of the input)'],['Voltage across R₁',G(v1,6)+' V'],['Current through R₁',G(I,5)+' A'],['Power in R₁ / R₂',G(I*I*r1,4)+' W / '+G(Vo*Vo/r2,4)+' W']],infoTitle:'More about this divider'},
    {cards:[['Vout',G(Vo,5)+' V',0,1],['Vin',G(Vin,5)+' V'],['R₁',G(r1,5)+' Ω'],['R₂',G(r2,5)+' Ω']],draw:cv=>{const{g,W,H,P}=cvs(cv,.4),a=18,w=W-36,y=64;g.fillStyle=P.accent;g.fillRect(a,y,w*v1/Vin,30);g.fillStyle=P.teal;g.fillRect(a+w*v1/Vin,y,w*Vo/Vin,30);tx(g,'Input voltage '+G(Vin,4)+' V is shared between the two resistors',W/2,28,{c:P.text,s:12});tx(g,'R₁ drops '+G(v1,4)+' V',a,y+52,{c:P.text,s:12,a:'left'});tx(g,'R₂ gives Vout = '+G(Vo,4)+' V',W-a,y+52,{c:P.text,s:12,a:'right'})}})}
  if(md==='cd'){const It=f.n('It'),r1=f.n('r1'),r2=f.n('r2');if(!(It>0&&r1>0&&r2>0))return 'The current and both resistances must be positive numbers.';const i1=It*r2/(r1+r2),i2=It*r1/(r1+r2),Rp=r1*r2/(r1+r2),tree=Pp(R(1,r1),R(2,r2));flow(tree,It);
   return fin({text:'I₁ = '+G(i1,6)+' A · I₂ = '+G(i2,6)+' A',steps:['Current divider: the smaller resistor carries the larger share. ⟦I₁ = I × R₂ / (R₁ + R₂)⟧ and ⟦I₂ = I × R₁ / (R₁ + R₂)⟧','Substitute: ⟦I₁ = '+G(It,5)+' × '+G(r2,5)+' / ('+G(r1,5)+' + '+G(r2,5)+') = '+G(i1,6)+' A⟧','⟦I₂ = '+G(It,5)+' × '+G(r1,5)+' / ('+G(r1,5)+' + '+G(r2,5)+') = '+G(i2,6)+' A⟧'],check:['Check: I₁ + I₂ = '+G(i1+i2,6)+' A, equal to the total current.'],info:[['Voltage across both resistors',G(It*Rp,6)+' V'],['Combined resistance (R₁ ∥ R₂)',G(Rp,6)+' Ω'],['Power in R₁ / R₂',G(i1*i1*r1,4)+' W / '+G(i2*i2*r2,4)+' W']],infoTitle:'More about this divider'},{cards:[['I₁ through R₁',G(i1,5)+' A',0,1],['I₂ through R₂',G(i2,5)+' A',0,1],['Voltage',G(It*Rp,5)+' V']],draw:cv=>circuit(cv,tree,null,true)})}
  if(md==='emf'){const E=f.n('E'),k=h.ke||'a';if(!(E>0))return 'The EMF must be a positive number.';
   if(k==='r'){const Vt=f.n('Vt'),Rl=f.n('Rl');if(!(Rl>0))return 'The external resistance must be positive.';if(!(Vt>0&&Vt<=E))return 'The terminal voltage must be above 0 and no more than the EMF.';const I=Vt/Rl,ri=(E-Vt)/I;
    return fin({text:'Internal resistance = '+G(ri,5)+' Ω',steps:['Current in the circuit: ⟦I = V / R = '+G(Vt,5)+' / '+G(Rl,5)+' = '+G(I,6)+' A⟧','Lost volts: ⟦E − V = '+G(E,5)+' − '+G(Vt,5)+' = '+G(E-Vt,5)+' V⟧','Internal resistance: ⟦r = (E − V) / I = '+G(E-Vt,5)+' / '+G(I,6)+' = '+G(ri,6)+' Ω⟧'],info:[['Current',G(I,5)+' A'],['Lost volts (I × r)',G(E-Vt,5)+' V'],['Efficiency (V / E)',G(Vt/E*100,4)+'%']],infoTitle:'More about this battery'},{cards:[['Internal resistance',G(ri,5)+' Ω',0,1],['Current',G(I,4)+' A'],['Lost volts',G(E-Vt,4)+' V']]})}
   const ri=f.n('ri'),Rl=f.n('Rl');if(!(ri>=0))return 'The internal resistance cannot be negative.';if(!(Rl>0))return 'The external resistance must be positive.';const I=E/(Rl+ri),Vt=I*Rl,lost=I*ri,Pl=I*I*Rl,Pr=I*I*ri,eff=Rl/(Rl+ri),Pm=ri>0?E*E/(4*ri):null;
   const r={text:'Current = '+G(I,6)+' A · Terminal voltage = '+G(Vt,5)+' V',steps:['Total resistance of the circuit: ⟦R + r = '+G(Rl,5)+' + '+G(ri,5)+' = '+G(Rl+ri,6)+' Ω⟧','Current: ⟦I = E / (R + r) = '+G(E,5)+' / '+G(Rl+ri,6)+' = '+G(I,6)+' A⟧','Terminal voltage: ⟦V = I × R = '+G(Vt,6)+' V⟧ (this equals E − I r)','Lost volts inside the battery: ⟦I × r = '+G(lost,6)+' V⟧','Power: useful ⟦I²R = '+G(Pl,5)+' W⟧, wasted inside ⟦I²r = '+G(Pr,5)+' W⟧, total ⟦E × I = '+G(E*I,5)+' W⟧'],info:[['Lost volts',G(lost,5)+' V'],['Power delivered to the load',G(Pl,5)+' W'],['Power wasted in the battery',G(Pr,5)+' W'],['Efficiency',G(eff*100,4)+'%'],...(Pm!==null?[['Maximum possible load power (when R = r)',G(Pm,5)+' W']]:[]),['Short-circuit current (R = 0)',ri>0?G(E/ri,5)+' A':'unlimited (ideal battery)']],infoTitle:'More about this battery'};
   return fin(r,{cards:[['Current',G(I,5)+' A',0,1],['Terminal voltage',G(Vt,5)+' V'],['Lost volts',G(lost,4)+' V'],['Efficiency',G(eff*100,4)+'%']],draw:ri>0?cv=>X.plot(cv,[{f:x=>x<0?NaN:E*E*x/((x+ri)*(x+ri))}],[{x:Rl,y:Pl,t:'your load: '+G(Pl,3)+' W'},{x:ri,y:Pm,t:'peak when R = r',below:true}],X.domain([0,Math.max(3*ri,2*Rl),Rl])):undefined})}
  const k=h.kr||'R',mt=h.mt||MAT[0][0],rho=mt==='c'?f.n('rho'):+mt,q=f.n('q'),cs=h.cs||'dia';if(!(rho>0))return 'The resistivity must be a positive number.';if(!(q>0))return 'The size of the wire must be a positive number.';const A=cs==='dia'?Math.PI*Math.pow(q*1e-3/2,2):q*1e-6;
  const stA=cs==='dia'?['Cross-sectional area of a round wire: ⟦A = π × (d / 2)² = π × ('+G(q,5)+' × 10⁻³ / 2)² = '+G(A,5)+' m²⟧']:['Convert mm² to m²: ⟦A = '+G(q,5)+' × 10⁻⁶ = '+G(A,5)+' m²⟧'];
  if(k==='R'){const L=f.n('L');if(!(L>0))return 'The length must be a positive number of metres.';const Rr=rho*L/A;return fin({text:'Resistance = '+G(Rr,5)+' Ω',steps:[...stA,'Resistance of a wire: ⟦R = ρ × L / A⟧','Substitute: ⟦R = '+G(rho,4)+' × '+G(L,5)+' / '+G(A,5)+' = '+G(Rr,6)+' Ω⟧'],info:[['Resistance per metre',G(Rr/L,5)+' Ω/m'],['Conductance (1 / R)',G(1/Rr,5)+' S'],['Conductivity (1 / ρ)',G(1/rho,4)+' S/m'],['Cross-sectional area',G(A*1e6,5)+' mm²']],infoTitle:'More about this wire'},{cards:[['Resistance',G(Rr,5)+' Ω',0,1],['Per metre',G(Rr/L,4)+' Ω/m'],['Area',G(A*1e6,4)+' mm²']]})}
  const Rt=f.n('Rt');if(!(Rt>0))return 'The target resistance must be a positive number.';const L=Rt*A/rho;return fin({text:'Length = '+G(L,5)+' m',steps:[...stA,'Rearrange ⟦R = ρ × L / A⟧ for the length: ⟦L = R × A / ρ⟧','Substitute: ⟦L = '+G(Rt,5)+' × '+G(A,5)+' / '+G(rho,4)+' = '+G(L,6)+' m⟧'],info:[['Resistance per metre',G(Rt/L,5)+' Ω/m'],['Cross-sectional area',G(A*1e6,5)+' mm²']],infoTitle:'More about this wire'},{cards:[['Length',G(L,5)+' m',0,1],['Per metre',G(Rt/L,4)+' Ω/m']]})}});
})();

/* ================= RADIOACTIVITY CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,sup,sub,cvs,tx,line,dot,fin,bars,mkTool,table,ELS,ELN}=X;
const NA=6.02214076e23,U_KG=1.66053906892e-27,MEV_J=1.602176634e-13,MH=1.00782503223,MN=1.00866491595,U_MEV=931.49410242,LN2=Math.LN2;
const TU={s:[1,'seconds'],min:[60,'minutes'],h:[3600,'hours'],d:[86400,'days'],y:[31557600,'years']};
const TUo=[['s','seconds'],['min','minutes'],['h','hours'],['d','days'],['y','years']];
const sel=(id,l,op)=>[id,l,'','selh',op];
const act=a=>a>=1e9?G(a/1e9,5)+' GBq':a>=1e6?G(a/1e6,5)+' MBq':a>=1e3?G(a/1e3,5)+' kBq':G(a,5)+' Bq';
const nuc=(A,Z,s)=>'<span class="nuc"><i><span>'+A+'</span><span>'+Z+'</span></i>'+s+'</span>';
const curve=(cv,N0,T,t,N,unit,lab)=>{const tm=Math.max(t||0,4*T)*1.05,pts=[];for(let k=1;k<=4;k++)pts.push({x:k*T,y:N0/Math.pow(2,k),t:G(N0/Math.pow(2,k),3)});if(t!==null&&t>0)pts.push({x:t,y:N,t:'now: '+G(N,4)});
 X.plot(cv,[{f:x=>x<0?NaN:N0*Math.pow(.5,x/T)}],pts,X.domain([0,tm,T]))};
const symZ=s=>{s=s.trim();if(/^\d+$/.test(s))return +s;const i=ELS.findIndex(e=>e.toLowerCase()===s.toLowerCase());return i<0?null:i+1};
const REF=[['H-2',1.1123],['He-4',7.0739],['C-12',7.6801],['O-16',7.9762],['Fe-56',8.7903],['U-235',7.5909],['U-238',7.5703]];
mkTool('radioactivity-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['decay','Half-life and radioactive decay'],['act','Activity and decay constant'],['c14','Carbon-14 dating'],['eq','Nuclear decay equation (alpha, beta, gamma)'],['bind','Binding energy and mass defect']]}],
 hint:'',
 fields:h=>{const md=h.md||'decay',TUsel=['tu','Time unit for half-life and time','','sel',TUo];
  if(md==='decay'){const k=h.kd||'N';return[sel('kd','What do you want to find?',[['N','Amount remaining after a time'],['t','Time taken to decay to an amount'],['T','The half-life'],['N0','The starting amount']]),
   ...(k==='N'?[['N0','Initial amount (N₀)','e.g. 80'],['T','Half-life','e.g. 5'],['t','Time elapsed','e.g. 15']]:k==='t'?[['N0','Initial amount (N₀)','e.g. 80'],['N','Amount remaining (N)','e.g. 10'],['T','Half-life','e.g. 5']]:k==='T'?[['N0','Initial amount (N₀)','e.g. 80'],['N','Amount remaining (N)','e.g. 10'],['t','Time elapsed','e.g. 15']]:[['N','Amount remaining now (N)','e.g. 10'],['T','Half-life','e.g. 5'],['t','Time elapsed','e.g. 15']]),TUsel]}
  if(md==='act'){const k=h.ka||'n';return[sel('ka','What do you know?',[['n','The number of radioactive nuclei'],['m','The mass of the sample'],['a','The activity (find the number of nuclei)']]),['T','Half-life','e.g. 5730'],TUsel,...(k==='n'?[['N','Number of radioactive nuclei','e.g. 1e15']]:k==='m'?[['m','Mass of the sample (g)','e.g. 1'],['M','Molar mass (g/mol), about the mass number','e.g. 226']]:[['A','Activity','e.g. 5'],['au','Activity unit','','sel',[['1','Bq'],['1e3','kBq'],['1e6','MBq'],['1e9','GBq'],['3.7e10','Ci'],['3.7e7','mCi'],['3.7e4','µCi']]]])]}
  if(md==='c14'){const k=h.kc||'pct';return[sel('kc','What do you know?',[['pct','Percentage of carbon-14 remaining'],['act','Measured activity compared with living material']]),...(k==='pct'?[['p','Carbon-14 remaining (%)','e.g. 25']]:[['A','Activity of the sample (counts per min per gram)','e.g. 7.65'],['A0','Activity of living material (default 15.3)','15.3','opt']]),['th','Half-life of carbon-14 in years (default 5730)','5730','opt']]}
  if(md==='eq')return[['el','Element symbol or atomic number','e.g. U or 92','text'],['A','Mass number (A)','e.g. 238'],['ty','Type of decay','','sel',[['alpha','Alpha decay (α)'],['bm','Beta-minus decay (β⁻)'],['bp','Beta-plus decay (β⁺)'],['ec','Electron capture'],['gamma','Gamma emission (γ)'],['n','Neutron emission'],['p','Proton emission']]]];
  return[['Z','Atomic number (Z, protons)','e.g. 2'],['A','Mass number (A, protons + neutrons)','e.g. 4'],['M','Atomic mass of the atom (u)','e.g. 4.002603']]},
 run:(h,f)=>{const md=h.md||'decay',u=f.raw('tu')||'s',US=TU[u]?TU[u][0]:1,UN=TU[u]?TU[u][1]:'seconds';
  if(md==='decay'){const k=h.kd||'N';let N0=f.has('N0')?f.n('N0'):null,N=f.has('N')?f.n('N'):null,T=f.has('T')?f.n('T'):null,t=f.has('t')?f.n('t'):null,st;
   if(k==='N'){if(!(N0>0&&T>0))return 'The initial amount and the half-life must be positive numbers.';if(t<0)return 'The time cannot be negative.';N=N0*Math.pow(.5,t/T);st=['Number of half-lives: ⟦n = t / T = '+G(t,5)+' / '+G(T,5)+' = '+G(t/T,6)+'⟧','Each half-life halves the amount: ⟦N = N₀ × (1/2)ⁿ = '+G(N0,5)+' × (1/2)^'+G(t/T,5)+' = '+G(N,6)+'⟧']}
   else if(k==='t'){if(!(N0>0&&N>0&&T>0))return 'All values must be positive numbers.';if(N>N0)return 'The amount remaining cannot be larger than the starting amount.';t=T*Math.log2(N0/N);st=['Rearrange ⟦N = N₀ × (1/2)^(t / T)⟧ using logarithms: ⟦t = T × log₂(N₀ / N)⟧','Substitute: ⟦t = '+G(T,5)+' × log₂('+G(N0,5)+' / '+G(N,5)+') = '+G(T,5)+' × '+G(Math.log2(N0/N),6)+' = '+G(t,6)+'⟧ '+UN]}
   else if(k==='T'){if(!(N0>0&&N>0&&t>0))return 'All values must be positive numbers.';if(N>=N0)return 'The amount remaining must be smaller than the starting amount to find a half-life.';T=t*LN2/Math.log(N0/N);st=['Rearrange for the half-life: ⟦T = t × ln 2 / ln(N₀ / N)⟧','Substitute: ⟦T = '+G(t,5)+' × 0.6931 / ln('+G(N0,5)+' / '+G(N,5)+') = '+G(T,6)+'⟧ '+UN]}
   else{if(!(N>0&&T>0))return 'The amount and the half-life must be positive numbers.';if(t<0)return 'The time cannot be negative.';N0=N*Math.pow(2,t/T);st=['Work backwards: ⟦N₀ = N × 2^(t / T) = '+G(N,5)+' × 2^('+G(t,5)+' / '+G(T,5)+') = '+G(N0,6)+'⟧']}
   const lam=LN2/T,n=t/T,res=k==='N'?'Remaining = '+G(N,6):k==='t'?'Time = '+G(t,6)+' '+UN:k==='T'?'Half-life = '+G(T,6)+' '+UN:'Starting amount = '+G(N0,6);
   return fin({text:res,steps:st,check:['Check: after '+G(n,5)+' half-lives the fraction left is (1/2)^'+G(n,5)+' = '+G(Math.pow(.5,n),6)+', which is '+G(N/N0,6)+' of the start.'],info:[['Fraction remaining',G(N/N0*100,6)+'%'],['Amount decayed',G(N0-N,6)+'  ('+G((1-N/N0)*100,6)+'%)'],['Number of half-lives',G(n,6)],['Decay constant λ = ln 2 / T',G(lam,6)+' per '+UN.replace(/s$/,'')],['Mean life τ = T / ln 2',G(T/LN2,6)+' '+UN]],infoTitle:'More about this decay'},{cards:[['Remaining',G(N,5),0,k==='N'],['Time',G(t,5)+' '+UN,0,k==='t'],['Half-life',G(T,5)+' '+UN,0,k==='T'],['Start',G(N0,5),0,k==='N0']],draw:cv=>curve(cv,N0,T,t,N,UN)})}
  if(md==='act'){const k=h.ka||'n',T=f.n('T');if(!(T>0))return 'The half-life must be a positive number.';const lam=LN2/(T*US);let N,A,st=['Decay constant: ⟦λ = ln 2 / T½ = 0.6931 / ('+G(T,5)+' × '+G(US,6)+' s) = '+G(lam,6)+' s⁻¹⟧'],extra=[];
   if(k==='n'){N=f.n('N');if(!(N>0))return 'The number of nuclei must be a positive number.';A=lam*N;st.push('Activity: ⟦A = λ × N = '+G(lam,5)+' × '+G(N,5)+' = '+G(A,6)+' Bq⟧')}
   else if(k==='m'){const m=f.n('m'),M=f.n('M');if(!(m>0&&M>0))return 'Mass and molar mass must be positive numbers.';N=m/M*NA;A=lam*N;st.push('Number of nuclei: ⟦N = (m / M) × Nₐ = ('+G(m,5)+' / '+G(M,5)+') × 6.022 × 10²³ = '+G(N,5)+'⟧','Activity: ⟦A = λ × N = '+G(A,6)+' Bq⟧');extra.push(['Specific activity (per gram)',act(A/m)+' per g'])}
   else{const a=f.n('A')*f.n('au');if(!(a>0))return 'The activity must be a positive number.';A=a;N=A/lam;st.push('Rearrange ⟦A = λ × N⟧: ⟦N = A / λ = '+G(A,5)+' / '+G(lam,5)+' = '+G(N,6)+'⟧')}
   return fin({text:k==='a'?'Nuclei = '+G(N,5):'Activity = '+act(A),steps:st,info:[['Activity in becquerels',G(A,6)+' Bq  (decays per second)'],['Activity in curies',G(A/3.7e10,6)+' Ci'],['Number of nuclei',G(N,6)],['Mean life τ = 1 / λ',G(1/lam/US,6)+' '+UN],['Half-life in seconds',G(T*US,6)+' s'],...extra],infoTitle:'More about this source'},{cards:[['Activity',act(A),0,k!=='a'],['Nuclei',G(N,4),0,k==='a'],['λ',G(lam,4)+' s⁻¹']]})}
  if(md==='c14'){const k=h.kc||'pct',T=f.raw('th')===''?5730:f.n('th');if(!(T>0))return 'The half-life must be a positive number of years.';let p,A0=15.3;
   if(k==='pct'){p=f.n('p');if(!(p>0&&p<=100))return 'The percentage remaining must be above 0 and no more than 100.'}else{A0=f.raw('A0')===''?15.3:f.n('A0');const A=f.n('A');if(!(A>0&&A0>0))return 'Both activities must be positive numbers.';if(A>A0)return 'The sample cannot be more active than living material.';p=A/A0*100}
   const t=T*Math.log(100/p)/LN2;const st=(k==='act'?['Fraction remaining: ⟦A / A₀ = '+G(f.n('A'),5)+' / '+G(A0,5)+' = '+G(p/100,6)+'⟧']:[]).concat(['Age from the decay law: ⟦t = T½ × ln(N₀ / N) / ln 2⟧','Substitute: ⟦t = '+G(T,5)+' × ln(100 / '+G(p,5)+') / 0.6931 = '+G(t,6)+' years⟧']);
   return fin({text:'Age ≈ '+G(t,4)+' years',steps:st,check:t>50000?['Treat this with caution: after about 50,000 years too little carbon-14 is left to measure reliably.']:['This is a radiocarbon age. Calendar ages are usually found by calibrating against tree rings and other records.'],info:[['Half-lives that have passed',G(t/T,5)],['Fraction of C-14 left',G(p,5)+'%'],['Reliable range','Up to roughly 50,000 years']],infoTitle:'More about this age'},{cards:[['Age',G(t,4)+' years',0,1],['Half-lives',G(t/T,4)],['C-14 left',G(p,4)+'%']],draw:cv=>curve(cv,100,T,t,p,'years')})}
  if(md==='eq'){const Z=symZ(f.raw('el')),A=f.n('A'),ty=f.raw('ty');if(Z===null||Z<1||Z>118)return 'Enter an element symbol like U or Ra, or an atomic number from 1 to 118.';if(!Number.isInteger(A)||A<Z)return 'The mass number must be a whole number that is at least the atomic number ('+Z+').';if(A>320)return 'Please use a mass number of 320 or less.';
   const sy=ELS[Z-1],nm=ELN[Z-1];let Zd,Ad,out,pn,names,why;
   if(ty==='alpha'){Zd=Z-2;Ad=A-4;pn=[[4,2,'He']];names=['alpha particle (helium nucleus)'];why='An alpha particle (⁴₂He) carries away 2 protons and 2 neutrons.'}
   else if(ty==='bm'){Zd=Z+1;Ad=A;pn=[[0,-1,'e'],[0,0,'ν̄']];names=['electron (beta particle)','antineutrino'];why='A neutron turns into a proton, so the atomic number goes up by 1 and the mass number stays the same.'}
   else if(ty==='bp'){Zd=Z-1;Ad=A;pn=[[0,1,'e'],[0,0,'ν']];names=['positron (beta-plus particle)','neutrino'];why='A proton turns into a neutron, so the atomic number goes down by 1 and the mass number stays the same.'}
   else if(ty==='ec'){Zd=Z-1;Ad=A;pn=[[0,0,'ν']];names=['neutrino'];why='The nucleus captures an inner electron, turning a proton into a neutron. The atomic number goes down by 1.'}
   else if(ty==='gamma'){Zd=Z;Ad=A;pn=[[0,0,'γ']];names=['gamma ray (photon)'];why='A gamma ray only removes energy, so the numbers of protons and neutrons do not change.'}
   else if(ty==='n'){Zd=Z;Ad=A-1;pn=[[1,0,'n']];names=['neutron'];why='One neutron leaves the nucleus, so the mass number goes down by 1.'}
   else{Zd=Z-1;Ad=A-1;pn=[[1,1,'p']];names=['proton'];why='One proton leaves the nucleus, so both the mass number and the atomic number go down by 1.'}
   if(Zd<1||Zd>118)return 'This decay is not possible for '+sy+'-'+A+': it would give an atomic number of '+Zd+'.';if(Ad<Zd||Ad<1)return 'This decay is not possible for '+sy+'-'+A+': the daughter nucleus would have more protons than its mass number.';
   const ds=ELS[Zd-1],dn=ELN[Zd-1],lhs=nuc(A,Z,sy)+(ty==='ec'?' + '+nuc(0,-1,'e'):'')+(ty==='gamma'?'*':''),rhs=nuc(Ad,Zd,ds)+pn.map(q=>' + '+nuc(q[0],q[1],q[2])).join('');
   const txt=(ty==='gamma'?sy+'-'+A+'*':sy+'-'+A)+(ty==='ec'?' + e⁻':'')+' → '+ds+'-'+Ad+pn.map(q=>' + '+(q[2]==='e'?(q[1]<0?'e⁻':'e⁺'):q[2])).join('');
   const sA=Ad+pn.reduce((s,q)=>s+q[0],0),sZ=Zd+pn.reduce((s,q)=>s+q[1],0),lA=A+(ty==='ec'?0:0),lZ=Z+(ty==='ec'?-1:0);
   return fin({html:lhs+' <b>→</b> '+rhs,steps:[why,'Parent nucleus: '+nm+'-'+A+' (Z = '+Z+', A = '+A+', neutrons = '+(A-Z)+')','Daughter nucleus: '+dn+'-'+Ad+' (Z = '+Zd+', A = '+Ad+', neutrons = '+(Ad-Zd)+')','Written out: '+txt,'Conservation of mass number (top numbers): '+lA+' = '+sA+'. Conservation of charge (bottom numbers): '+lZ+' = '+sZ+'.'],check:['Both the top numbers (mass number) and the bottom numbers (charge) balance on each side.'],info:[['Parent',nm+'-'+A],['Daughter',dn+'-'+Ad],['Particle emitted',names.join(' and ')],['Neutrons: parent → daughter',(A-Z)+' → '+(Ad-Zd)]],infoTitle:'About this decay'},{cards:[['Parent',sy+'-'+A],['Daughter',ds+'-'+Ad,0,1],['Emitted',names[0].split(' (')[0]]]})}
  const Z=f.n('Z'),A=f.n('A'),Mm=f.n('M');if(!Number.isInteger(Z)||!Number.isInteger(A)||Z<1||A<2||Z>A)return 'Enter whole numbers with 1 ≤ Z ≤ A (and A at least 2).';if(!(Mm>0))return 'The atomic mass must be a positive number in u.';
  const N=A-Z,sum=Z*MH+N*MN,dm=sum-Mm;if(dm<=0)return 'The atomic mass you entered ('+G(Mm,8)+' u) is not smaller than its separate protons, neutrons and electrons ('+G(sum,8)+' u). Check the value: it should be the atomic mass in u from a data table.';
  const E=dm*U_MEV,EA=E/A,st=['Protons: Z = '+Z+', neutrons: N = A − Z = '+N,'Mass of the separate parts (using the hydrogen atom mass so the electrons balance): ⟦Z × mₕ + N × mₙ = '+Z+' × '+MH+' + '+N+' × '+MN+' = '+G(sum,9)+' u⟧','Mass defect: ⟦Δm = '+G(sum,9)+' − '+G(Mm,9)+' = '+G(dm,6)+' u⟧','Binding energy: ⟦E = Δm × 931.494 MeV/u = '+G(E,6)+' MeV⟧','Per nucleon: ⟦E / A = '+G(E,6)+' / '+A+' = '+G(EA,5)+' MeV⟧'];
  const list=[['Yours ('+(ELS[Z-1]||'?')+'-'+A+')',EA],...REF.filter(r=>r[0]!==(ELS[Z-1]||'?')+'-'+A)];
  return fin({text:'Binding energy = '+G(E,5)+' MeV',steps:st,info:[['Mass defect',G(dm,6)+' u  =  '+G(dm*U_KG,5)+' kg'],['Binding energy',G(E,6)+' MeV  =  '+G(E*MEV_J,5)+' J'],['Binding energy per nucleon',G(EA,5)+' MeV'],['Why it matters','Iron-56 is among the most tightly bound nuclei (about 8.8 MeV per nucleon). Lighter nuclei can release energy by fusing and heavier ones by splitting.']],infoTitle:'More about this nucleus'},{cards:[['Binding energy',G(E,5)+' MeV',0,1],['Per nucleon',G(EA,4)+' MeV'],['Mass defect',G(dm,4)+' u']],draw:cv=>bars(cv,{l:list.map(x=>x[0].replace(/ \(.*\)/,'')),v:list.map(x=>x[1]),hl:i=>i===0,title:'Binding energy per nucleon (MeV): yours in orange',ratio:.6,fmt:y=>G(y,3)})})}});
})();

/* ================= REFRACTION CALCULATOR (SNELL'S LAW) ================= */
(()=>{const X=TX.X,{G,D,rad,deg,cvs,tx,line,dot,fin,mkTool}=X;
const C0=299792458;
const MED=[['1.0003','Air (n = 1.0003)'],['1','Vacuum (n = 1)'],['1.31','Ice (n = 1.31)'],['1.333','Water (n = 1.333)'],['1.361','Ethanol (n = 1.361)'],['1.473','Glycerine (n = 1.473)'],['1.49','Acrylic or Perspex (n = 1.49)'],['1.52','Crown glass (n = 1.52)'],['1.62','Flint glass (n = 1.62)'],['2.417','Diamond (n = 2.417)'],['c','Another material (type n)']];
const first=v=>[MED.find(m=>m[0]===v),...MED.filter(m=>m[0]!==v)];
const mf=(id,label,def,h,nid)=>[[id,label,'','selh',first(def)],...((h[id]||def)==='c'?[[nid,'Refractive index n','e.g. 1.45']]:[])];
const nv=(id,h,f,nid,def)=>{const v=h[id]||def;return v==='c'?f.n(nid):+v};
const nm=(id,h,def)=>{const v=h[id]||def,m=MED.find(x=>x[0]===v);return v==='c'?'custom':m[1].replace(/ \(n = .*\)/,'')};
const ang=v=>G(v,5)+'°';
/* ray diagram at a flat boundary */
const rays=(cv,n1,n2,t1,t2,tir,nn)=>{const{g,W,H,P}=cvs(cv,.78),cx=W/2,cy=H*.5,L=Math.min(W*.42,H*.42),s1=rad(t1);
 g.globalAlpha=.10+Math.min(.2,(n1-1)*.12);g.fillStyle=P.teal;g.fillRect(0,0,W,cy);g.globalAlpha=.10+Math.min(.3,(n2-1)*.12);g.fillRect(0,cy,W,H-cy);g.globalAlpha=1;
 line(g,0,cy,W,cy,P.text,2);line(g,cx,cy-L-8,cx,cy+L+8,P.muted,1.3,[5,4]);tx(g,'normal',cx+6,cy-L-12,{c:P.muted,s:11,a:'left',w:'400'});
 tx(g,'n₁ = '+G(n1,5),12,22,{c:P.text,s:13,a:'left'});tx(g,'n₂ = '+G(n2,5),12,H-14,{c:P.text,s:13,a:'left'});
 const ix=cx-L*Math.sin(s1),iy=cy-L*Math.cos(s1),arrow=(x1,y1,x2,y2,c,w,d)=>{line(g,x1,y1,x2,y2,c,w,d);const a=Math.atan2(y2-y1,x2-x1);g.fillStyle=c;g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-11*Math.cos(a-.4),y2-11*Math.sin(a-.4));g.lineTo(x2-11*Math.cos(a+.4),y2-11*Math.sin(a+.4));g.fill()};
 arrow(ix,iy,cx,cy,P.accent,3);arrow(cx,cy,cx+L*Math.sin(s1),cy-L*Math.cos(s1),tir?P.accent:P.muted,tir?3:1.6,tir?null:[5,4]);
 if(!tir&&t2!==null){const s2=rad(t2);arrow(cx,cy,cx+L*Math.sin(s2),cy+L*Math.cos(s2),P.teal,3);g.strokeStyle=P.teal;g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,40,Math.PI/2-s2,Math.PI/2);g.stroke();tx(g,ang(t2),cx+70*Math.sin(s2/2),cy+70*Math.cos(s2/2)+4,{c:P.teal,s:12})}
 g.strokeStyle=P.accent;g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,48,-Math.PI/2-s1,-Math.PI/2);g.stroke();tx(g,ang(t1),cx-72*Math.sin(s1/2),cy-72*Math.cos(s1/2)+4,{c:P.accent,s:12});
 tx(g,tir?'Total internal reflection: no light passes through':(nn||''),W/2,H-14,{c:tir?P.red:P.muted,s:12,w:tir?'700':'400'})};
const slab=(cv,n1,n2,t1,t2,th,s)=>{const{g,W,H,P}=cvs(cv,.78),a1=rad(t1),a2=rad(t2),h=1,L=1.1,pts=[[-L*Math.sin(a1),L*Math.cos(a1)],[0,0],[Math.tan(a2)*h,-h],[Math.tan(a2)*h+L*Math.sin(a1),-h-L*Math.cos(a1)],[h*Math.tan(a1)+L*Math.sin(a1),-h-L*Math.cos(a1)],[-2,0],[2,0],[-2,-h],[2,-h]],
 xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),sc=Math.min((W-30)/(x1-x0),(H-50)/(y1-y0)),ox=(W-(x1-x0)*sc)/2-x0*sc,oy=H-(H-(y1-y0)*sc)/2+y0*sc-12,Q=p=>[ox+p[0]*sc,oy-p[1]*sc];
 const[tl,tr,bl,br]=[Q([-2,0]),Q([2,0]),Q([-2,-h]),Q([2,-h])];g.fillStyle=P.teal+'33';g.fillRect(0,tl[1],W,bl[1]-tl[1]);line(g,0,tl[1],W,tl[1],P.text,1.6);line(g,0,bl[1],W,bl[1],P.text,1.6);
 const seg=(a,b,c,w,d)=>{const A=Q(a),B=Q(b);line(g,A[0],A[1],B[0],B[1],c,w,d)};seg(pts[0],pts[1],P.accent,3);seg(pts[1],pts[2],P.teal,3);seg(pts[2],pts[3],P.accent,3);seg(pts[1],pts[4],P.muted,1.6,[5,4]);
 tx(g,'n₁ = '+G(n1,4),10,18,{c:P.text,s:12,a:'left'});tx(g,'slab, n₂ = '+G(n2,4)+', thickness '+G(th,4),10,Q([0,-h/2])[1]+4,{c:P.text,s:12,a:'left'});
 const e=Q(pts[3]),d=Q(pts[4]);line(g,e[0],e[1],d[0],d[1],P.red,2);tx(g,'shift '+G(s,4),(e[0]+d[0])/2,e[1]+18,{c:P.red,s:12});tx(g,'emergent ray is parallel to the incident ray',W/2,H-6,{c:P.muted,s:11,w:'400'})};
const depthDraw=(cv,n1,n2,dr,da)=>{const{g,W,H,P}=cvs(cv,.78),sy=H*.34,cx=W*.4,scale=(H*.5)/Math.max(dr,da,1e-9),yo=sy+dr*scale,ya=sy+da*scale;
 g.fillStyle=P.teal;g.globalAlpha=.16;g.fillRect(0,sy,W,H-sy);g.globalAlpha=1;line(g,0,sy,W,sy,P.text,2);tx(g,'n₂ = '+G(n2,4)+' (observer)',10,18,{c:P.text,s:12,a:'left'});tx(g,'n₁ = '+G(n1,4)+' (object)',10,H-10,{c:P.text,s:12,a:'left'});
 dot(g,cx,yo,7,P.accent);tx(g,'object',cx+12,yo+4,{c:P.text,s:12,a:'left'});dot(g,cx,ya,6,P.muted);tx(g,'appears here',cx+12,ya+4,{c:P.muted,s:12,a:'left'});
 const ti=rad(15),dx=Math.tan(ti)*(yo-sy),x1=cx+dx,s2=Math.min(.999,n1*Math.sin(ti)/n2),t2=Math.asin(s2);line(g,cx,yo,x1,sy,P.accent,2.4);const ex=x1+Math.tan(t2)*sy*.8;line(g,x1,sy,ex,sy-sy*.8,P.accent,2.4);line(g,x1,sy,cx,ya,P.muted,1.6,[5,4]);
 line(g,W-125,sy,W-125,yo,P.text,1.3);tx(g,'real '+G(dr,4),W-125,yo+16,{c:P.text,s:11});line(g,W-45,sy,W-45,ya,P.teal,1.3);tx(g,'apparent '+G(da,4),W-45,ya+16,{c:P.teal,s:11})};
mkTool('refraction-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['snell',"Snell's law: find an angle or a refractive index"],['crit','Critical angle and total internal reflection'],['speed','Speed of light and wavelength in a material'],['depth','Real and apparent depth'],['slab','Shift of a ray through a glass slab']]}],
 hint:'Angles are measured from the normal (the line at right angles to the surface), in degrees.',
 fields:h=>{const md=h.md||'snell';
  if(md==='snell'){const k=h.ks||'a2',m1=mf('m1','Material 1 (light starts here)','1.0003',h,'n1'),m2=mf('m2','Material 2 (light enters here)','1.52',h,'n2');
   return[['ks','What do you want to find?','','selh',[['a2','The refracted angle'],['a1','The incident angle'],['n2','The refractive index of material 2'],['n1','The refractive index of material 1']]],
    ...(k==='n1'?[]:m1),...(k==='n2'?[]:m2),...(k==='a2'||k==='n2'||k==='n1'?[['t1','Angle of incidence in material 1 (°)','e.g. 40']]:[]),...(k==='a1'||k==='n2'||k==='n1'?[['t2','Angle of refraction in material 2 (°)','e.g. 25']]:[]),...(k==='n1'?mf('m2','Material 2','1.52',h,'n2'):[]),...(k==='n2'?mf('m1','Material 1','1.0003',h,'n1'):[])].filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i)}
  if(md==='crit')return[...mf('m1','Denser material (light starts here)','1.52',h,'n1'),...mf('m2','Less dense material outside','1.0003',h,'n2'),['ta','Angle of incidence to test (°, optional)','e.g. 50','opt']];
  if(md==='speed'){const k=h.kv||'v';return[['kv','What do you want to find?','','selh',[['v','Speed of light in a material'],['n','Refractive index from a measured speed']]],...(k==='v'?[...mf('m1','Material','1.52',h,'n1'),['w','Wavelength in vacuum (nm, optional)','e.g. 589','opt']]:[['v','Speed of light in the material (m/s)','e.g. 2.25e8']])]}
  if(md==='depth'){const k=h.kd||'a';return[['kd','What do you want to find?','','selh',[['a','Apparent depth from the real depth'],['r','Real depth from the apparent depth']]],...mf('m1','Object is in (real depth)','1.333',h,'n1'),...mf('m2','Observer is in','1.0003',h,'n2'),[k==='a'?'dr':'da',k==='a'?'Real depth':'Apparent depth','e.g. 2']]}
  return[...mf('m1','Surrounding material','1.0003',h,'n1'),...mf('m2','Slab material','1.52',h,'n2'),['th','Thickness of the slab','e.g. 5'],['t1','Angle of incidence (°)','e.g. 45']]},
 run:(h,f)=>{const md=h.md||'snell';
  if(md==='snell'){const k=h.ks||'a2';let n1=k==='n1'?null:nv('m1',h,f,'n1','1.0003'),n2=k==='n2'?null:nv('m2',h,f,'n2','1.52'),t1=f.has('t1')?f.n('t1'):null,t2=f.has('t2')?f.n('t2'):null,st=['Snell’s law: ⟦n₁ × sin θ₁ = n₂ × sin θ₂⟧'],tir=false;
   if(k==='n1'){n2=nv('m2',h,f,'n2','1.52')}if(k==='n2'){n1=nv('m1',h,f,'n1','1.0003')}
   for(const n of[n1,n2])if(n!==null&&!(n>=1))return 'A refractive index cannot be below 1.';
   if(t1!==null&&!(t1>=0&&t1<90))return 'The angle of incidence must be from 0° up to (but not including) 90°.';if(t2!==null&&!(t2>=0&&t2<90))return 'The angle of refraction must be from 0° up to (but not including) 90°.';
   if(k==='a2'){const s=n1*Math.sin(rad(t1))/n2;if(s>1+1e-12){tir=true;const tc=deg(Math.asin(n2/n1));st.push('Rearrange: ⟦sin θ₂ = n₁ × sin θ₁ / n₂ = '+G(n1,5)+' × sin '+ang(t1)+' / '+G(n2,5)+' = '+G(s,5)+'⟧','This is greater than 1, so no refracted angle exists. The light is totally reflected. The critical angle here is '+ang(tc)+'.')}
    else{t2=deg(Math.asin(Math.min(1,s)));st.push('Rearrange: ⟦sin θ₂ = n₁ × sin θ₁ / n₂ = '+G(n1,5)+' × sin '+ang(t1)+' / '+G(n2,5)+' = '+G(s,6)+'⟧','Take the inverse sine: ⟦θ₂ = sin⁻¹('+G(s,6)+') = '+ang(t2)+'⟧')}}
   else if(k==='a1'){const s=n2*Math.sin(rad(t2))/n1;if(s>1+1e-12)return 'No incident angle is possible: light in material 1 (n = '+G(n1,5)+') cannot refract at '+ang(t2)+' into material 2 (n = '+G(n2,5)+'). The ratio n₂ × sin θ₂ / n₁ would be '+G(s,5)+', above 1.';t1=deg(Math.asin(Math.min(1,s)));st.push('Rearrange: ⟦sin θ₁ = n₂ × sin θ₂ / n₁ = '+G(n2,5)+' × sin '+ang(t2)+' / '+G(n1,5)+' = '+G(s,6)+'⟧','⟦θ₁ = sin⁻¹('+G(s,6)+') = '+ang(t1)+'⟧')}
   else if(k==='n2'){if(!(t1>0&&t2>0))return 'Both angles must be above 0° to find a refractive index.';n2=n1*Math.sin(rad(t1))/Math.sin(rad(t2));st.push('Rearrange: ⟦n₂ = n₁ × sin θ₁ / sin θ₂ = '+G(n1,5)+' × sin '+ang(t1)+' / sin '+ang(t2)+' = '+G(n2,6)+'⟧')}
   else{if(!(t1>0&&t2>0))return 'Both angles must be above 0° to find a refractive index.';n1=n2*Math.sin(rad(t2))/Math.sin(rad(t1));st.push('Rearrange: ⟦n₁ = n₂ × sin θ₂ / sin θ₁ = '+G(n2,5)+' × sin '+ang(t2)+' / sin '+ang(t1)+' = '+G(n1,6)+'⟧')}
   if(n1<1-1e-9||n2<1-1e-9)return 'These values give a refractive index below 1, which is not possible. Check the angles.';
   const info=[['Refractive indices','n₁ = '+G(n1,6)+', n₂ = '+G(n2,6)],['Speed of light in material 1',G(C0/n1,5)+' m/s'],['Speed of light in material 2',G(C0/n2,5)+' m/s']];
   if(!tir){info.push(['Bending',Math.abs(n1-n2)<1e-9?'No bending (same index)':n2>n1?'Toward the normal (entering a denser material)':'Away from the normal (entering a less dense material)'],['Ratio n₂ / n₁',G(n2/n1,6)]);if(n1>n2)info.push(['Critical angle for this pair',ang(deg(Math.asin(n2/n1)))])}
   const text=tir?'Total internal reflection':k==='a2'?'θ₂ = '+ang(t2):k==='a1'?'θ₁ = '+ang(t1):k==='n2'?'n₂ = '+G(n2,6):'n₁ = '+G(n1,6);
   return fin({text,steps:st,check:tir?undefined:['Check: n₁ sin θ₁ = '+G(n1*Math.sin(rad(t1)),6)+' and n₂ sin θ₂ = '+G(n2*Math.sin(rad(t2)),6)+'.'],info,infoTitle:'More about this refraction'},{cards:[['Incident angle',ang(t1),0,k==='a1'],['Refracted angle',tir?'none':ang(t2),0,k==='a2'],['n₁',G(n1,5),0,k==='n1'],['n₂',G(n2,5),0,k==='n2']],draw:cv=>rays(cv,n1,n2,t1,tir?null:t2,tir,tir?'':'Light bends '+(n2>n1?'toward':n2<n1?'away from':'neither toward nor away from')+' the normal')})}
  if(md==='crit'){const n1=nv('m1',h,f,'n1','1.52'),n2=nv('m2',h,f,'n2','1.0003');if(!(n1>=1&&n2>=1))return 'Refractive indices cannot be below 1.';if(!(n1>n2))return 'Total internal reflection needs light to start in the denser material, so n₁ must be larger than n₂.';
   const tc=deg(Math.asin(n2/n1));let ta=f.raw('ta')===''?null:f.n('ta');if(ta!==null&&!(ta>=0&&ta<90))return 'The test angle must be from 0° up to 90°.';
   const st=['At the critical angle the refracted ray travels along the surface, so θ₂ = 90° and sin θ₂ = 1.','Snell’s law gives: ⟦sin θc = n₂ / n₁ = '+G(n2,5)+' / '+G(n1,5)+' = '+G(n2/n1,6)+'⟧','So ⟦θc = sin⁻¹('+G(n2/n1,6)+') = '+ang(tc)+'⟧'];let tir=false,t2=null,use=tc,note='Drawn at the critical angle: the refracted ray just grazes the surface.';
   if(ta!==null){use=ta;if(ta>tc+1e-9){tir=true;st.push('The angle of incidence '+ang(ta)+' is greater than '+ang(tc)+', so the light is totally internally reflected.');note=''}else{t2=deg(Math.asin(n1*Math.sin(rad(ta))/n2));st.push('The angle of incidence '+ang(ta)+' is less than '+ang(tc)+', so the light refracts out at '+ang(t2)+'.');note='Light refracts out of the denser material.'}}else t2=89.9;
   return fin({text:'Critical angle = '+ang(tc),steps:st,info:[['Critical angle',ang(tc)],...(ta!==null?[['At '+ang(ta),tir?'Total internal reflection':'Refracts out at '+ang(t2)]]:[]),['Where it is used','Optical fibres, prisms in binoculars, diamonds that sparkle and mirages']],infoTitle:'More about total internal reflection'},{cards:[['Critical angle',ang(tc),0,1],['n₁ / n₂',G(n1,4)+' / '+G(n2,4)]],draw:cv=>rays(cv,n1,n2,use,tir?null:t2,tir,note)})}
  if(md==='speed'){const k=h.kv||'v';if(k==='n'){const v=f.n('v');if(!(v>0))return 'The speed must be a positive number.';if(v>C0*1.0000001)return 'Light cannot travel faster than '+G(C0,9)+' m/s in a material.';const n=C0/v;return fin({text:'n = '+G(n,6),steps:['Refractive index: ⟦n = c / v = '+G(C0,9)+' / '+G(v,5)+' = '+G(n,6)+'⟧'],info:[['Speed as a fraction of c',G(v/C0*100,5)+'%']],infoTitle:'More'},{cards:[['Refractive index',G(n,5),0,1]]})}
   const n=nv('m1',h,f,'n1','1.52');if(!(n>=1))return 'The refractive index cannot be below 1.';const v=C0/n,w=f.raw('w')===''?null:f.n('w');if(w!==null&&!(w>0))return 'The wavelength must be positive.';
   const st=['Speed of light in a material: ⟦v = c / n = '+G(C0,9)+' / '+G(n,5)+' = '+G(v,6)+' m/s⟧'];const info=[['Speed of light in the material',G(v,6)+' m/s'],['As a fraction of c',G(100/n,5)+'%'],['In km/s',G(v/1000,6)]];
   if(w!==null){const wl=w/n,fq=C0/(w*1e-9);st.push('The frequency stays the same, but the wavelength shrinks: ⟦λ = λ₀ / n = '+G(w,5)+' / '+G(n,5)+' = '+G(wl,5)+' nm⟧');info.push(['Wavelength in the material',G(wl,5)+' nm'],['Frequency (unchanged)',G(fq,5)+' Hz'])}
   return fin({text:'v = '+G(v,5)+' m/s',steps:st,info,infoTitle:'More about light in this material'},{cards:[['Speed',G(v,4)+' m/s',0,1],['n',G(n,5)],['% of c',G(100/n,4)+'%'],...(w!==null?[['Wavelength',G(w/n,4)+' nm']]:[])]})}
  if(md==='depth'){const k=h.kd||'a',n1=nv('m1',h,f,'n1','1.333'),n2=nv('m2',h,f,'n2','1.0003');if(!(n1>=1&&n2>=1))return 'Refractive indices cannot be below 1.';const q=f.n(k==='a'?'dr':'da');if(!(q>0))return 'The depth must be a positive number.';
   const dr=k==='a'?q:q*n1/n2,da=k==='a'?q*n2/n1:q;return fin({text:k==='a'?'Apparent depth = '+G(da,5):'Real depth = '+G(dr,5),steps:['Looking straight down, the apparent depth is: ⟦apparent depth = real depth × n₂ / n₁⟧ where n₁ is the material the object is in and n₂ is the observer’s material',k==='a'?'Substitute: ⟦apparent = '+G(dr,5)+' × '+G(n2,5)+' / '+G(n1,5)+' = '+G(da,6)+'⟧':'Rearrange: ⟦real = apparent × n₁ / n₂ = '+G(da,5)+' × '+G(n1,5)+' / '+G(n2,5)+' = '+G(dr,6)+'⟧'],info:[['Real depth',G(dr,6)],['Apparent depth',G(da,6)],['Ratio apparent ÷ real',G(n2/n1,5)],['Note','This formula is accurate when you look almost straight down. Use the same unit for both depths.']],infoTitle:'More about apparent depth'},{cards:[['Real depth',G(dr,5),0,k==='r'],['Apparent depth',G(da,5),0,k==='a']],draw:cv=>depthDraw(cv,n1,n2,dr,da)})}
  const n1=nv('m1',h,f,'n1','1.0003'),n2=nv('m2',h,f,'n2','1.52'),th=f.n('th'),t1=f.n('t1');if(!(n1>=1&&n2>=1))return 'Refractive indices cannot be below 1.';if(!(th>0))return 'The thickness must be a positive number.';if(!(t1>=0&&t1<90))return 'The angle of incidence must be from 0° up to (but not including) 90°.';
  const s=n1*Math.sin(rad(t1))/n2;if(s>=1)return 'Total internal reflection at the first surface: no light enters the slab.';const t2=deg(Math.asin(s)),sh=th*Math.sin(rad(t1-t2))/Math.cos(rad(t2)),path=th/Math.cos(rad(t2));
  return fin({text:'Lateral shift = '+G(sh,5),steps:['Angle inside the slab: ⟦sin θ₂ = n₁ × sin θ₁ / n₂ = '+G(s,6)+'⟧, so ⟦θ₂ = '+ang(t2)+'⟧','Lateral shift: ⟦d = t × sin(θ₁ − θ₂) / cos θ₂ = '+G(th,5)+' × sin('+ang(t1-t2)+') / cos '+ang(t2)+' = '+G(sh,6)+'⟧','Distance travelled inside the slab: ⟦t / cos θ₂ = '+G(path,6)+'⟧'],info:[['Angle inside the slab',ang(t2)],['Lateral shift',G(sh,6)],['Path length in the slab',G(path,6)],['Emergent ray','Parallel to the incident ray, at '+ang(t1)]],infoTitle:'More about the slab'},{cards:[['Shift',G(sh,5),0,1],['Angle inside',ang(t2)],['Path in slab',G(path,5)]],draw:cv=>slab(cv,n1,n2,t1,t2,th,sh)})}});
})();

/* ================= THERMODYNAMICS CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,cvs,tx,line,dot,fin,mkTool,niceStep}=X;
const R=8.314462618;
const GAS={m:{n:'monatomic gas',cv:1.5*R,g:5/3},d:{n:'diatomic gas',cv:2.5*R,g:7/5},p:{n:'polyatomic gas',cv:3*R,g:4/3}};
const GSEL=['gs','Type of gas','','sel',[['m','Monatomic (helium, neon, argon)'],['d','Diatomic (nitrogen, oxygen, air)'],['p','Polyatomic (carbon dioxide, methane)']]];
const TUS=['tu','Temperature unit','','sel',[['K','kelvin (K)'],['C','degrees Celsius (°C)']]];
const toK=(v,u)=>u==='C'?v+273.15:v;
const J=v=>Math.abs(v)>=1e5?G(v/1000,5)+' kJ':G(v,5)+' J';
const sel=(id,l,op)=>[id,l,'','selh',op];
const signed=(cv,labels,vals,title)=>{const{g,W,H,P}=cvs(cv,.55),L=14,w=W-2*L,n=vals.length,mx=Math.max(...vals.map(Math.abs),1e-12),zy=H/2+6,h=H/2-44,bw=w/n;
 tx(g,title,W/2,18,{c:P.text,s:12});line(g,L,zy,W-L,zy,P.text,1.4);
 vals.forEach((v,i)=>{const bh=Math.abs(v)/mx*h,x=L+i*bw+bw*.2;g.fillStyle=i===n-1?P.accent:P.teal;g.fillRect(x,v>=0?zy-bh:zy,bw*.6,bh);tx(g,labels[i],x+bw*.3,v>=0?zy+16:zy-8,{c:P.text,s:12});tx(g,J(v),x+bw*.3,v>=0?zy-bh-6:zy+bh+16,{c:P.muted,s:11,w:'400'})})};
/* P-V diagram: curve(V) returns P; V in m3, P in Pa */
const pv=(cv,V1,P1,V2,P2,curve,label)=>{const{g,W,H,P}=cvs(cv,.7),L=52,Rr=16,T=40,B=40,w=W-L-Rr,h=H-T-B,vm=Math.max(V1,V2)*1.25,pm=Math.max(P1,P2,curve(Math.min(V1,V2)))*1.2||1,sx=v=>L+v/vm*w,sy=p=>T+h-p/pm*h;
 g.font='11px Lato,sans-serif';const st=niceStep(pm/4);for(let p=0;p<=pm;p+=st){line(g,L,sy(p),W-Rr,sy(p),P.line,1);tx(g,G(p/1000,3),L-6,sy(p)+4,{c:P.muted,s:11,w:'400',a:'right'})}
 line(g,L,T+h,W-Rr,T+h,P.text,1.4);line(g,L,T,L,T+h,P.text,1.4);tx(g,'Pressure (kPa)',L,T-10,{c:P.muted,s:11,w:'400',a:'left'});tx(g,'Volume (litres)',L+w/2,H-6,{c:P.muted,s:11,w:'400'});
 const vs=niceStep(vm*1000/5);for(let v=0;v<=vm*1000;v+=vs)tx(g,G(v,3),sx(v/1000),T+h+16,{c:P.muted,s:11,w:'400'});
 const lo=Math.min(V1,V2),hi=Math.max(V1,V2),N=60;g.beginPath();g.moveTo(sx(V1),sy(0));
 if(Math.abs(V2-V1)<1e-15){g.lineTo(sx(V1),sy(P1));g.lineTo(sx(V1),sy(P2))}else for(let i=0;i<=N;i++){const v=V1+(V2-V1)*i/N;g.lineTo(sx(v),sy(curve(v)))}
 g.lineTo(sx(V2),sy(0));g.closePath();g.fillStyle=P.teal+'30';g.fill();g.beginPath();if(Math.abs(V2-V1)<1e-15){g.moveTo(sx(V1),sy(P1));g.lineTo(sx(V1),sy(P2))}else for(let i=0;i<=N;i++){const v=V1+(V2-V1)*i/N;i?g.lineTo(sx(v),sy(curve(v))):g.moveTo(sx(v),sy(curve(v)))}g.strokeStyle=P.teal;g.lineWidth=3;g.stroke();
 dot(g,sx(V1),sy(P1),6,P.accent);tx(g,'1',sx(V1)-10,sy(P1)-8,{c:P.text,s:13});dot(g,sx(V2),sy(P2),6,P.red);tx(g,'2',sx(V2)+10,sy(P2)-8,{c:P.text,s:13});tx(g,label,W/2,15,{c:P.text,s:12})};
const eng=(cv,Qh,Wk,Qc,lab)=>{const{g,W,H,P}=cvs(cv,.6),mid=W/2,bw=Math.min(150,W*.4),bh=54,x0=mid-bw/2,y0=H/2-bh/2,sc=Math.min(46,H*.18)/Math.max(Qh,1e-12);
 g.fillStyle=P.red+'33';g.fillRect(14,10,W-28,34);tx(g,lab[0],mid,32,{c:P.text,s:13});g.fillStyle=P.teal+'33';g.fillRect(14,H-44,W-28,34);tx(g,lab[1],mid,H-22,{c:P.text,s:13});
 g.fillStyle=P.soft;g.fillRect(x0,y0,bw,bh);g.strokeStyle=P.text;g.lineWidth=2;g.strokeRect(x0,y0,bw,bh);tx(g,lab[2],mid,y0+bh/2+5,{c:P.text,s:14});
 const arr=(x,y1,y2,wd,c,t,al)=>{const wv=Math.max(4,wd);g.fillStyle=c;g.fillRect(x-wv/2,Math.min(y1,y2),wv,Math.abs(y2-y1)-8);g.beginPath();const d=y2>y1?1:-1;g.moveTo(x-wv,y2-d*10);g.lineTo(x+wv,y2-d*10);g.lineTo(x,y2);g.fill();tx(g,t,x+(al||wv+8),(y1+y2)/2+4,{c:P.text,s:12,a:'left'})};
 arr(x0+bw*.3,44,y0,Qh*sc,P.red,'Qh = '+J(Qh));arr(x0+bw*.3,y0+bh,H-44,Qc*sc,P.teal,'Qc = '+J(Qc));
 g.fillStyle=P.accent;g.fillRect(x0+bw,y0+bh/2-Math.max(4,Wk*sc)/2,Math.min(60,W-x0-bw-70),Math.max(4,Wk*sc));tx(g,'W = '+J(Wk),x0+bw+8,y0+bh/2-Math.max(4,Wk*sc)/2-8,{c:P.text,s:12,a:'left'})};
mkTool('thermodynamics-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['first','First law: ΔU = Q − W'],['proc','Gas process: work, heat and internal energy'],['eng','Heat engines, refrigerators and heat pumps'],['ent','Entropy change']]}],
 hint:'For heating or cooling a substance with Q = mcΔT or latent heat, use the Heat Calculator.',
 fields:h=>{const md=h.md||'first';
  if(md==='first'){const k=h.kf||'U';return[sel('kf','What do you want to find?',[['U','Change in internal energy ΔU'],['Q','Heat added Q'],['W','Work done by the system W']]),...(k==='U'?[['Q','Heat added to the system, Q (J)','e.g. 500'],['W','Work done by the system, W (J)','e.g. 200']]:k==='Q'?[['dU','Change in internal energy ΔU (J)','e.g. 300'],['W','Work done by the system, W (J)','e.g. 200']]:[['Q','Heat added to the system, Q (J)','e.g. 500'],['dU','Change in internal energy ΔU (J)','e.g. 300']])]}
  if(md==='proc'){const k=h.kp||'t';return[sel('kp','Process',[['t','Isothermal (constant temperature)'],['p','Isobaric (constant pressure)'],['a','Adiabatic (no heat flow)'],['v','Isochoric (constant volume)']]),GSEL,['n','Amount of gas (mol)','e.g. 1'],['T1','Initial temperature','e.g. 300'],TUS,['V1','Initial volume (litres)','e.g. 10'],...(k==='v'?[['T2','Final temperature','e.g. 450']]:[['V2','Final volume (litres)','e.g. 20']])]}
  if(md==='eng'){const k=h.ke||'c';return[sel('ke','What do you know?',[['c','Reservoir temperatures (Carnot, the best possible)'],['e','Heat and work values of a real engine'],['f','Refrigerator or heat pump performance']]),
   ...(k==='c'?[['Th','Hot reservoir temperature','e.g. 600'],['Tc','Cold reservoir temperature','e.g. 300'],TUS,['Qh','Heat taken from the hot reservoir (J, optional)','e.g. 1000','opt']]:k==='e'?[['Qh','Heat taken from the hot reservoir, Qh (J)','e.g. 1000','opt'],['Qc','Heat rejected to the cold reservoir, Qc (J)','e.g. 700','opt'],['Wk','Useful work output, W (J)','e.g. 300','opt']]:[['dv','Device','','sel',[['r','Refrigerator or air conditioner (cooling)'],['h','Heat pump (heating)']]],['Th','Hot side temperature','e.g. 300'],['Tc','Cold side temperature','e.g. 270'],TUS])]}
  const k=h.kn||'q';return[sel('kn','What do you want to find?',[['q','Entropy change from heat at constant temperature'],['h','Entropy change when heating or cooling a substance'],['g','Entropy change of an ideal gas'],['f','Total entropy change when heat flows hot to cold']]),
   ...(k==='q'?[['Q','Heat transferred (J, negative if removed)','e.g. 3340'],['T','Temperature','e.g. 273.15'],TUS]:k==='h'?[['m','Mass (kg)','e.g. 1'],['c','Specific heat capacity (J/kg·K)','e.g. 4186'],['T1','Initial temperature','e.g. 20'],['T2','Final temperature','e.g. 80'],TUS]:k==='g'?[GSEL,['n','Amount of gas (mol)','e.g. 1'],['V1','Initial volume (litres)','e.g. 10'],['V2','Final volume (litres)','e.g. 20'],['T1','Initial temperature','e.g. 300'],['T2','Final temperature','e.g. 300'],TUS]:[['Q','Heat transferred (J)','e.g. 1000'],['Th','Hot body temperature','e.g. 500'],['Tc','Cold body temperature','e.g. 300'],TUS])]},
 run:(h,f)=>{const md=h.md||'first';
  if(md==='first'){const k=h.kf||'U';let Q=f.has('Q')?f.n('Q'):null,W=f.has('W')?f.n('W'):null,dU=f.has('dU')?f.n('dU'):null,st=['First law of thermodynamics: ⟦ΔU = Q − W⟧ (Q is heat added to the system, W is work done by the system)'];
   if(k==='U'){dU=Q-W;st.push('Substitute: ⟦ΔU = '+G(Q,6)+' − '+G(W,6)+' = '+G(dU,7)+' J⟧')}else if(k==='Q'){Q=dU+W;st.push('Rearrange: ⟦Q = ΔU + W = '+G(dU,6)+' + '+G(W,6)+' = '+G(Q,7)+' J⟧')}else{W=Q-dU;st.push('Rearrange: ⟦W = Q − ΔU = '+G(Q,6)+' − '+G(dU,6)+' = '+G(W,7)+' J⟧')}
   const say=[Q>0?'Heat flows into the system.':Q<0?'Heat flows out of the system.':'No heat flows.',W>0?'The system does work on its surroundings (it expands).':W<0?'Work is done on the system (it is compressed).':'No work is done.',dU>0?'The internal energy rises, so the temperature of a gas rises.':dU<0?'The internal energy falls, so the temperature of a gas falls.':'The internal energy is unchanged.'];
   return fin({text:k==='U'?'ΔU = '+J(dU):k==='Q'?'Q = '+J(Q):'W = '+J(W),steps:st,info:[['Heat Q',J(Q)],['Work by the system W',J(W)],['Change in internal energy ΔU',J(dU)],...say.map((s,i)=>[['Heat','Work','Energy'][i],s])],infoTitle:'What this means'},{cards:[['Q',J(Q),0,k==='Q'],['W',J(W),0,k==='W'],['ΔU',J(dU),0,k==='U']],draw:cv=>signed(cv,['Q (heat in)','W (work out)','ΔU'],[Q,W,dU],'Energy balance: ΔU = Q − W')})}
  if(md==='proc'){const k=h.kp||'t',gz=GAS[f.raw('gs')],n=f.n('n'),u=f.raw('tu'),T1=toK(f.n('T1'),u),V1=f.n('V1')/1000;if(!(n>0&&T1>0&&V1>0))return 'The amount of gas, the absolute temperature and the volume must all be positive.';
   let V2,T2,P1=n*R*T1/V1,P2,W,dU,Q,curve,lab,st=['Pressure at the start from the ideal gas law: ⟦P₁ = nRT₁ / V₁ = '+G(n,4)+' × 8.314 × '+G(T1,5)+' / '+G(V1,5)+' = '+G(P1,6)+' Pa⟧','This is a '+gz.n+', so ⟦Cv = '+(gz.cv/R)+'R = '+G(gz.cv,5)+' J/mol·K⟧ and ⟦γ = '+G(gz.g,4)+'⟧'];
   if(k==='v'){T2=toK(f.n('T2'),u);if(!(T2>0))return 'The final temperature must be above absolute zero.';V2=V1;P2=P1*T2/T1;W=0;dU=n*gz.cv*(T2-T1);Q=dU;curve=()=>P1;lab='Isochoric: constant volume';st.push('No change of volume means no work: ⟦W = 0⟧','⟦ΔU = n Cv ΔT = '+G(n,4)+' × '+G(gz.cv,5)+' × '+G(T2-T1,5)+' = '+G(dU,6)+' J⟧','⟦Q = ΔU = '+G(Q,6)+' J⟧')}
   else{V2=f.n('V2')/1000;if(!(V2>0))return 'The final volume must be positive.';
    if(k==='t'){T2=T1;P2=P1*V1/V2;W=n*R*T1*Math.log(V2/V1);dU=0;Q=W;curve=v=>P1*V1/v;lab='Isothermal: P × V is constant';st.push('Temperature is constant, so the internal energy does not change: ⟦ΔU = 0⟧','Work: ⟦W = nRT ln(V₂ / V₁) = '+G(n,4)+' × 8.314 × '+G(T1,5)+' × ln('+G(V2/V1,5)+') = '+G(W,6)+' J⟧','⟦Q = W = '+G(Q,6)+' J⟧ (all the heat becomes work)')}
    else if(k==='p'){P2=P1;T2=T1*V2/V1;W=P1*(V2-V1);dU=n*gz.cv*(T2-T1);Q=dU+W;curve=()=>P1;lab='Isobaric: constant pressure';st.push('Final temperature: ⟦T₂ = T₁ × V₂ / V₁ = '+G(T2,6)+' K⟧','Work: ⟦W = P ΔV = '+G(P1,6)+' × '+G(V2-V1,5)+' = '+G(W,6)+' J⟧','⟦ΔU = n Cv ΔT = '+G(dU,6)+' J⟧ and ⟦Q = ΔU + W = '+G(Q,6)+' J⟧')}
    else{T2=T1*Math.pow(V1/V2,gz.g-1);P2=P1*Math.pow(V1/V2,gz.g);dU=n*gz.cv*(T2-T1);Q=0;W=-dU;curve=v=>P1*Math.pow(V1/v,gz.g);lab='Adiabatic: no heat flows in or out';st.push('No heat flows: ⟦Q = 0⟧','Final temperature: ⟦T₂ = T₁ × (V₁ / V₂)^(γ − 1) = '+G(T2,6)+' K⟧','⟦ΔU = n Cv ΔT = '+G(dU,6)+' J⟧','Work comes from the internal energy: ⟦W = −ΔU = '+G(W,6)+' J⟧')}}
   P2=P2??P1;if(k==='v'){curve=()=>P1}
   return fin({text:'W = '+J(W)+' · Q = '+J(Q)+' · ΔU = '+J(dU),steps:st,check:['Check the first law: ΔU = Q − W = '+G(Q-W,6)+' J.'],info:[['Pressure 1 → 2',G(P1/1000,5)+' kPa → '+G(P2/1000,5)+' kPa  ('+G(P1/101325,4)+' atm → '+G(P2/101325,4)+' atm)'],['Temperature 1 → 2',G(T1,5)+' K → '+G(T2,5)+' K  ('+G(T1-273.15,5)+' °C → '+G(T2-273.15,5)+' °C)'],['Volume 1 → 2',G(V1*1000,5)+' L → '+G(V2*1000,5)+' L']],infoTitle:'State of the gas'},{cards:[['Work W',J(W),0,1],['Heat Q',J(Q)],['ΔU',J(dU)],['Final T',G(T2,5)+' K']],draw:cv=>pv(cv,V1,P1,V2,P2,curve,lab),draw2:cv=>signed(cv,['Q (heat in)','W (work out)','ΔU'],[Q,W,dU],'Energy balance')})}
  if(md==='eng'){const k=h.ke||'c';
   if(k==='c'){const u=f.raw('tu'),Th=toK(f.n('Th'),u),Tc=toK(f.n('Tc'),u);if(!(Tc>0&&Th>0))return 'Temperatures must be above absolute zero.';if(!(Th>Tc))return 'The hot reservoir must be hotter than the cold one.';const e=1-Tc/Th,Qh=f.raw('Qh')===''?null:f.n('Qh'),st=['Carnot efficiency: ⟦η = 1 − Tc / Th = 1 − '+G(Tc,5)+' / '+G(Th,5)+' = '+G(e,6)+'⟧ (temperatures in kelvin)'];
    const info=[['Maximum efficiency',G(e*100,5)+'%'],['Hot / cold temperature',G(Th,5)+' K / '+G(Tc,5)+' K']];let draw;let cards=[['Max efficiency',G(e*100,4)+'%',0,1]];
    if(Qh!==null){if(!(Qh>0))return 'The heat input must be positive.';const Wk=e*Qh,Qc=Qh-Wk;st.push('Maximum work: ⟦W = η × Qh = '+G(e,5)+' × '+G(Qh,5)+' = '+G(Wk,6)+' J⟧','Heat rejected: ⟦Qc = Qh − W = '+G(Qc,6)+' J⟧');info.push(['Maximum work',J(Wk)],['Heat rejected',J(Qc)]);cards.push(['Work W',J(Wk)],['Heat rejected',J(Qc)]);draw=cv=>eng(cv,Qh,Wk,Qc,['Hot reservoir '+G(Th,4)+' K','Cold reservoir '+G(Tc,4)+' K','Engine'])}
    return fin({text:'Carnot efficiency = '+G(e*100,5)+'%',steps:st,check:['No real engine working between these temperatures can be more efficient than this.'],info,infoTitle:'More about this engine'},{cards,draw})}
   if(k==='e'){let Qh=f.raw('Qh')===''?null:f.n('Qh'),Qc=f.raw('Qc')===''?null:f.n('Qc'),Wk=f.raw('Wk')===''?null:f.n('Wk');const have=[Qh,Qc,Wk].filter(x=>x!==null).length;if(have!==2)return 'Fill in exactly two of the three values (Qh, Qc, W) and leave the third empty.';
    if(Qh===null){Qh=Qc+Wk}else if(Qc===null){Qc=Qh-Wk}else Wk=Qh-Qc;if(!(Qh>0&&Qc>=0&&Wk>=0))return 'These values are not possible for a heat engine: Qh must be positive, and Qc and W cannot be negative (Qh = W + Qc).';const e=Wk/Qh;
    return fin({text:'Efficiency = '+G(e*100,5)+'%',steps:['Energy is conserved: ⟦Qh = W + Qc⟧, so Qh = '+G(Qh,6)+' J, Qc = '+G(Qc,6)+' J and W = '+G(Wk,6)+' J','Efficiency: ⟦η = W / Qh = '+G(Wk,6)+' / '+G(Qh,6)+' = '+G(e,6)+'⟧'],info:[['Efficiency',G(e*100,5)+'%'],['Heat wasted',J(Qc)+' ('+G(Qc/Qh*100,4)+'% of the input)']],infoTitle:'More about this engine'},{cards:[['Efficiency',G(e*100,4)+'%',0,1],['Qh',J(Qh)],['W',J(Wk)],['Qc',J(Qc)]],draw:cv=>eng(cv,Qh,Wk,Qc,['Hot reservoir','Cold reservoir','Engine'])})}
   const u=f.raw('tu'),Th=toK(f.n('Th'),u),Tc=toK(f.n('Tc'),u),dv=f.raw('dv');if(!(Tc>0&&Th>0))return 'Temperatures must be above absolute zero.';if(!(Th>Tc))return 'The hot side must be hotter than the cold side.';const cop=dv==='r'?Tc/(Th-Tc):Th/(Th-Tc);
   return fin({text:'Best possible COP = '+G(cop,5),steps:[dv==='r'?'Carnot COP of a refrigerator: ⟦COP = Tc / (Th − Tc) = '+G(Tc,5)+' / ('+G(Th,5)+' − '+G(Tc,5)+') = '+G(cop,6)+'⟧':'Carnot COP of a heat pump: ⟦COP = Th / (Th − Tc) = '+G(Th,5)+' / ('+G(Th,5)+' − '+G(Tc,5)+') = '+G(cop,6)+'⟧','Temperatures are in kelvin.'],info:[['Meaning','For every 1 J of electrical work, at most '+G(cop,4)+' J of heat is '+(dv==='r'?'removed from the cold space.':'delivered to the warm space.')],['Real devices','Typically reach about half to two thirds of this ideal value.']],infoTitle:'More about this device'},{cards:[['Maximum COP',G(cop,5),0,1],['Hot / cold',G(Th,4)+' K / '+G(Tc,4)+' K']]})}
  const k=h.kn||'q',u=f.raw('tu');
  if(k==='q'){const Q=f.n('Q'),T=toK(f.n('T'),u);if(!(T>0))return 'The temperature must be above absolute zero.';const dS=Q/T;return fin({text:'ΔS = '+G(dS,6)+' J/K',steps:['At constant temperature: ⟦ΔS = Q / T = '+G(Q,6)+' / '+G(T,6)+' = '+G(dS,6)+' J/K⟧','Temperature is in kelvin: '+G(T,6)+' K'],info:[['Meaning',dS>0?'Entropy rises (heat added).':dS<0?'Entropy falls (heat removed).':'No change.']],infoTitle:'More about this entropy change'},{cards:[['ΔS',G(dS,5)+' J/K',0,1],['T',G(T,5)+' K']]})}
  if(k==='h'){const m=f.n('m'),c=f.n('c'),T1=toK(f.n('T1'),u),T2=toK(f.n('T2'),u);if(!(m>0&&c>0))return 'Mass and specific heat capacity must be positive.';if(!(T1>0&&T2>0))return 'Temperatures must be above absolute zero.';const dS=m*c*Math.log(T2/T1);return fin({text:'ΔS = '+G(dS,6)+' J/K',steps:['Heating or cooling: ⟦ΔS = m c ln(T₂ / T₁)⟧ with temperatures in kelvin','Substitute: ⟦ΔS = '+G(m,5)+' × '+G(c,5)+' × ln('+G(T2,6)+' / '+G(T1,6)+') = '+G(dS,6)+' J/K⟧'],info:[['Heat transferred Q = mcΔT',J(m*c*(T2-T1))],['Meaning',dS>0?'Entropy of the substance rises as it warms.':dS<0?'Entropy of the substance falls as it cools.':'No change.']],infoTitle:'More about this entropy change'},{cards:[['ΔS',G(dS,5)+' J/K',0,1],['T₁ → T₂',G(T1,5)+' → '+G(T2,5)+' K']]})}
  if(k==='g'){const gz=GAS[f.raw('gs')],n=f.n('n'),V1=f.n('V1'),V2=f.n('V2'),T1=toK(f.n('T1'),u),T2=toK(f.n('T2'),u);if(!(n>0&&V1>0&&V2>0&&T1>0&&T2>0))return 'All values must be positive (temperatures above absolute zero).';const a=n*R*Math.log(V2/V1),b=n*gz.cv*Math.log(T2/T1),dS=a+b;return fin({text:'ΔS = '+G(dS,6)+' J/K',steps:['Ideal gas: ⟦ΔS = nR ln(V₂ / V₁) + n Cv ln(T₂ / T₁)⟧','Volume part: ⟦'+G(n,4)+' × 8.314 × ln('+G(V2/V1,5)+') = '+G(a,6)+' J/K⟧','Temperature part: ⟦'+G(n,4)+' × '+G(gz.cv,5)+' × ln('+G(T2/T1,6)+') = '+G(b,6)+' J/K⟧','Total: ⟦ΔS = '+G(dS,6)+' J/K⟧ ('+gz.n+')'],info:[['Volume part',G(a,6)+' J/K'],['Temperature part',G(b,6)+' J/K']],infoTitle:'More about this entropy change'},{cards:[['ΔS',G(dS,5)+' J/K',0,1]]})}
  const Q=f.n('Q'),Th=toK(f.n('Th'),u),Tc=toK(f.n('Tc'),u);if(!(Q>0))return 'The heat transferred must be positive.';if(!(Tc>0&&Th>0))return 'Temperatures must be above absolute zero.';if(!(Th>Tc))return 'For heat to flow naturally, the hot body must be hotter than the cold body.';const sh=-Q/Th,sc=Q/Tc,tot=sh+sc;
  return fin({text:'Total ΔS = '+G(tot,6)+' J/K',steps:['Hot body loses heat: ⟦ΔS_hot = −Q / Th = −'+G(Q,5)+' / '+G(Th,5)+' = '+G(sh,6)+' J/K⟧','Cold body gains heat: ⟦ΔS_cold = Q / Tc = '+G(Q,5)+' / '+G(Tc,5)+' = '+G(sc,6)+' J/K⟧','Total: ⟦ΔS_total = Q / Tc − Q / Th = '+G(tot,6)+' J/K⟧'],check:['The total is positive. This is the second law: heat flowing from hot to cold increases the total entropy.'],info:[['Hot body',G(sh,6)+' J/K'],['Cold body',G(sc,6)+' J/K'],['Lost opportunity','A Carnot engine could have turned '+J(Q*(1-Tc/Th))+' of this heat into work.']],infoTitle:'More about this heat flow'},{cards:[['Total ΔS',G(tot,5)+' J/K',0,1],['Hot body',G(sh,5)],['Cold body',G(sc,5)]]})}});
})();

/* ================= MOLE CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,{G,D,cvs,tx,line,dot,fin,mkTool,table}=X;
const VM=[['22.414','0 °C and 1 atm, STP (22.414 L/mol)'],['22.4','0 °C and 1 atm, rounded (22.4 L/mol)'],['24.465','25 °C and 1 atm (24.465 L/mol)'],['24','Room conditions, rounded (24 L/mol)']];
const hub=(cv,M,n,m,N,V,vm,name)=>{const{g,W,H,P}=cvs(cv,.78),cx=W/2,cy=H*.26,ky=H*.78,bw=Math.min(104,W*.3),bh=46,box=(x,y,t1,t2,c)=>{g.fillStyle=c;g.fillRect(x-bw/2,y-bh/2,bw,bh);g.strokeStyle=P.teal;g.lineWidth=2;g.strokeRect(x-bw/2,y-bh/2,bw,bh);tx(g,t1,x,y-5,{c:P.muted,s:10,w:'400'});tx(g,t2,x,y+14,{c:P.text,s:12})},
 arr=(x1,y1,x2,y2,t,ox,oy,al)=>{line(g,x1,y1,x2,y2,P.accent,2.2);const a=Math.atan2(y2-y1,x2-x1);g.fillStyle=P.accent;g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-9*Math.cos(a-.4),y2-9*Math.sin(a-.4));g.lineTo(x2-9*Math.cos(a+.4),y2-9*Math.sin(a+.4));g.fill();tx(g,t,(x1+x2)/2+ox,(y1+y2)/2+oy,{c:P.text,s:10,w:'400',a:al||'center'})};
 const xs=[W*.18,cx,W*.82];arr(cx-bw*.25,cy+bh/2,xs[0],ky-bh/2,'× M',-8,0,'right');arr(cx,cy+bh/2,xs[1],ky-bh/2,'× Vm',6,0,'left');arr(cx+bw*.25,cy+bh/2,xs[2],ky-bh/2,'× Nₐ',8,0,'left');
 box(cx,cy,'amount',G(n,5)+' mol',P.accent+'33');box(xs[0],ky,'mass',G(m,5)+' g',P.soft);box(xs[1],ky,'gas volume',G(V,5)+' L',P.soft);box(xs[2],ky,'particles',G(N,4),P.soft);
 tx(g,name+'  ·  M = '+G(M,6)+' g/mol',cx,18,{c:P.text,s:12})};
mkTool('mole-calculator',{cols:2,heads:[],hint:'Atomic masses are IUPAC standard values (for example Cl = 35.45). Textbooks that round differently may give slightly different last digits.',
 fields:h=>{const k=h.kn||'m',lab={m:'Mass of the sample',n:'Amount in moles',N:'Number of particles (molecules, atoms or formula units)',V:'Volume of gas'}[k];
  return[['sub','Formula (like H2O or Ca(OH)2) or molar mass in g/mol','e.g. H2O','text'],['kn','What do you know?','','selh',[['m','The mass'],['n','The number of moles'],['N','The number of particles'],['V','The volume of a gas']]],[k,lab,k==='m'?'e.g. 9':k==='n'?'e.g. 0.5':k==='N'?'e.g. 3.01e23':'e.g. 11.2'],
   ...(k==='m'?[['mu','Mass unit','','sel',[['1','grams (g)'],['1000','kilograms (kg)'],['0.001','milligrams (mg)']]]]:[]),...(k==='V'?[['vu','Volume unit','','sel',[['1','litres (dm³)'],['0.001','millilitres (cm³)'],['1000','cubic metres (m³)']]]]:[]),['vm','Molar volume of gases','','sel',VM]]},
 run:(h,f)=>{const k=h.kn||'m',mo=C.molar(f.raw('sub'));if(mo.err)return mo.err;const M=mo.M,vm=+f.raw('vm'),v=f.n(k);if(!(v>0))return 'The value must be a positive number.';
  let n,st=['Molar mass of '+mo.name+': ⟦M = '+G(M,6)+' g/mol⟧'];
  if(k==='m'){const g=v*+f.raw('mu');n=g/M;st.push('Moles from mass: ⟦n = m / M = '+G(g,6)+' / '+G(M,6)+' = '+G(n,6)+' mol⟧')}
  else if(k==='n'){n=v;st.push('Amount given: ⟦n = '+G(n,6)+' mol⟧')}
  else if(k==='N'){n=v/C.NA;st.push('Moles from particles: ⟦n = N / Nₐ = '+G(v,5)+' / 6.022 × 10²³ = '+G(n,6)+' mol⟧')}
  else{const L=v*+f.raw('vu');n=L/vm;st.push('Moles of gas: ⟦n = V / Vm = '+G(L,6)+' / '+G(vm,5)+' = '+G(n,6)+' mol⟧')}
  const m=n*M,N=n*C.NA,V=n*vm;if(k!=='m')st.push('Mass: ⟦m = n × M = '+G(n,5)+' × '+G(M,6)+' = '+G(m,6)+' g⟧');if(k!=='N')st.push('Particles: ⟦N = n × Nₐ = '+G(n,5)+' × 6.022 × 10²³ = '+G(N,5)+'⟧');if(k!=='V')st.push('Gas volume: ⟦V = n × Vm = '+G(n,5)+' × '+G(vm,5)+' = '+G(V,6)+' L⟧ (only meaningful if the substance is a gas)');
  let tbl,atoms=null;const info=[['Molar mass',G(M,6)+' g/mol'],['Moles',G(n,6)+' mol'],['Mass',G(m,6)+' g  =  '+G(m/1000,6)+' kg'],['Particles',G(N,6)],['Gas volume at '+G(vm,5)+' L/mol',G(V,6)+' L']];
  if(mo.counts){const els=Object.keys(mo.counts),tot=els.reduce((s,e)=>s+mo.counts[e],0);atoms=N*tot;info.push(['Total atoms in the sample',G(atoms,6)+'  ('+tot+' per formula unit)']);
   tbl=table(['Element','Atoms','Mass (g/mol)','Mass %'],els.map(e=>[e,String(mo.counts[e]),G(mo.counts[e]*C.MASS[e],6),G(mo.counts[e]*C.MASS[e]/M*100,5)+'%']),{foot:['Total',String(tot),G(M,6),'100%']})}
  return fin({text:'n = '+G(n,6)+' mol · m = '+G(m,6)+' g',steps:st,info,infoTitle:'All the conversions'},{cards:[['Moles',G(n,5)+' mol',0,k==='n'],['Mass',G(m,5)+' g',0,k==='m'],['Particles',G(N,4),0,k==='N'],['Gas volume',G(V,5)+' L',0,k==='V']],tbl,draw:cv=>hub(cv,M,n,m,N,V,vm,mo.formula?C.disp(mo.formula):mo.name)})}});
})();

/* ================= MOLARITY CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,{G,D,cvs,tx,line,dot,fin,mkTool}=X;
const VU=['vu','Volume unit','','sel',[['1','litres (L)'],['0.001','millilitres (mL)'],['1000','cubic metres (m³)']]];
const beaker=(cv,c,V,m,n,name)=>{const{g,W,H,P}=cvs(cv,.78),bw=Math.min(150,W*.46),bh=H*.46,x0=W/2-bw/2,y0=H*.24;
 g.fillStyle=P.teal+'55';g.fillRect(x0+3,y0+bh*.22,bw-6,bh*.78-3);g.strokeStyle=P.text;g.lineWidth=3;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0,y0+bh);g.lineTo(x0+bw,y0+bh);g.lineTo(x0+bw,y0);g.stroke();
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},k=Math.max(3,Math.min(60,Math.round(Math.pow(c,.5)*14)));for(let i=0;i<k;i++)dot(g,x0+10+rnd()*(bw-20),y0+bh*.25+rnd()*(bh*.7),3,P.accent);
 tx(g,name+' solution',W/2,16,{c:P.text,s:13});tx(g,G(c,5)+' mol/L',W/2,y0-10,{c:P.accent,s:17});tx(g,G(V,4)+' L of solution',W/2,y0+bh+20,{c:P.text,s:13});tx(g,G(n,4)+' mol  =  '+G(m,4)+' g of solute',W/2,y0+bh+40,{c:P.text,s:13});
 tx(g,'more dots = more concentrated (a picture, not to scale)',W/2,H-6,{c:P.muted,s:10,w:'400'})};
mkTool('molarity-calculator',{cols:2,heads:[],hint:'Molarity is moles of solute per litre of solution. For percentage, ppm, molality and unit conversions, use the Concentration Calculator.',
 fields:h=>{const k=h.kf||'c',u=h.ku||'g';
  return[['kf','What do you want to find?','','selh',[['c','The molarity of a solution'],['n','The amount to dissolve (moles and mass)'],['V','The volume of solution that holds a given amount']]],['sub','Formula of the solute (like NaCl) or its molar mass','e.g. NaCl','text'],
   ...(k==='c'?[['ku','You know the solute as','','selh',[['g','A mass in grams'],['n','A number of moles']]],u==='g'?['m','Mass of solute (g)','e.g. 5.85']:['n','Moles of solute (mol)','e.g. 0.1'],['V','Volume of solution','e.g. 500'],VU]:k==='n'?[['c','Molarity (mol/L)','e.g. 0.25'],['V','Volume of solution','e.g. 250'],VU]:[['ku','You know the solute as','','selh',[['g','A mass in grams'],['n','A number of moles']]],u==='g'?['m','Mass of solute (g)','e.g. 5.85']:['n','Moles of solute (mol)','e.g. 0.1'],['c','Molarity (mol/L)','e.g. 0.25']])]},
 run:(h,f)=>{const k=h.kf||'c',u=h.ku||'g',mo=C.molar(f.raw('sub'));if(mo.err)return mo.err;const M=mo.M,name=mo.formula?C.disp(mo.formula):'Your',st=['Molar mass of '+mo.name+': ⟦M = '+G(M,6)+' g/mol⟧'];let c,V,n,m;
   if(k==='c'){V=f.n('V')*+f.raw('vu');if(!(V>0))return 'The volume must be a positive number.';if(u==='g'){m=f.n('m');if(!(m>0))return 'The mass must be a positive number.';n=m/M;st.push('Moles: ⟦n = m / M = '+G(m,6)+' / '+G(M,6)+' = '+G(n,6)+' mol⟧')}else{n=f.n('n');if(!(n>0))return 'The number of moles must be positive.';m=n*M}
    c=n/V;st.push('Volume in litres: ⟦V = '+G(V,6)+' L⟧','Molarity: ⟦c = n / V = '+G(n,6)+' / '+G(V,6)+' = '+G(c,6)+' mol/L⟧')}
   else if(k==='n'){c=f.n('c');V=f.n('V')*+f.raw('vu');if(!(c>0&&V>0))return 'Molarity and volume must be positive numbers.';n=c*V;m=n*M;st.push('Moles needed: ⟦n = c × V = '+G(c,6)+' × '+G(V,6)+' = '+G(n,6)+' mol⟧','Mass to weigh out: ⟦m = n × M = '+G(n,6)+' × '+G(M,6)+' = '+G(m,6)+' g⟧')}
   else{c=f.n('c');if(!(c>0))return 'The molarity must be a positive number.';if(u==='g'){m=f.n('m');if(!(m>0))return 'The mass must be a positive number.';n=m/M;st.push('Moles: ⟦n = m / M = '+G(m,6)+' / '+G(M,6)+' = '+G(n,6)+' mol⟧')}else{n=f.n('n');if(!(n>0))return 'The number of moles must be positive.';m=n*M}V=n/c;st.push('Volume: ⟦V = n / c = '+G(n,6)+' / '+G(c,6)+' = '+G(V,6)+' L⟧')}
   const text=k==='c'?'Molarity = '+G(c,6)+' mol/L':k==='n'?'Dissolve '+G(m,6)+' g ('+G(n,6)+' mol)':'Volume = '+G(V,6)+' L';
   return fin({text,steps:st,info:[['Molarity',G(c,6)+' mol/L  (written '+G(c,4)+' M)'],['Moles of solute',G(n,6)+' mol'],['Mass of solute',G(m,6)+' g'],['Volume of solution',G(V,6)+' L  =  '+G(V*1000,6)+' mL'],['Mass concentration',G(m/V,6)+' g/L'],['In millimoles',G(n*1000,6)+' mmol  ('+G(c*1000,6)+' mmol/L)']],infoTitle:'More about this solution'},{cards:[['Molarity',G(c,5)+' M',0,k==='c'],['Moles',G(n,5)+' mol'],['Mass',G(m,5)+' g',0,k==='n'],['Volume',G(V,5)+' L',0,k==='V']],draw:cv=>beaker(cv,c,V,m,n,name)})}});
})();

/* ================= CONCENTRATION CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,{G,D,cvs,tx,line,fin,mkTool,table}=X;
const bar=(cv,parts,title)=>{const{g,W,H,P}=cvs(cv,.42),L=16,w=W-2*L,tot=parts.reduce((s,p)=>s+p.v,0);tx(g,title,W/2,22,{c:P.text,s:12});let x=L;parts.forEach((p,i)=>{const pw=w*p.v/tot;g.fillStyle=i?P.teal:P.accent;g.fillRect(x,40,pw,34);x+=pw;});
 tx(g,parts[0].t,L,100,{c:P.text,s:12,a:'left'});if(parts[1])tx(g,parts[1].t,W-L,100,{c:P.text,s:12,a:'right'})};
const MFD=['sub','Solute formula (like NaCl) or molar mass in g/mol','e.g. NaCl','text'];
mkTool('concentration-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['unit','Convert between concentration units'],['mix','Percentage concentration from amounts'],['mol','Molality and mole fraction']]}],
 hint:'Percent and ppm figures assume the solute and solution are measured in the units shown. For molarity problems, use the Molarity Calculator.',
 fields:h=>{const md=h.md||'unit';
  if(md==='unit')return[['ku','The concentration you know','','selh',[['gL','Grams per litre (g/L)'],['M','Moles per litre (mol/L)'],['pw','Percent weight per volume (g per 100 mL)'],['pm','Percent by mass (% w/w)'],['ppm','Parts per million (mg/L)']]],['v','Value','e.g. 5.85'],['sub','Molar mass or formula (needed for mol/L, optional otherwise)','e.g. NaCl','topt'],['rho','Density of the solution in g/mL (needed for % w/w, optional otherwise)','e.g. 1.0','opt']];
  if(md==='mix'){const k=h.km||'w';return[['km','What do you know?','','selh',[['w','Mass of solute and mass of solution'],['v','Mass of solute and volume of solution'],['x','Volume of solute and volume of solution']]]
   ,...(k==='w'?[['a','Mass of solute (g)','e.g. 20'],['b','Mass of the whole solution (g)','e.g. 120']]:k==='v'?[['a','Mass of solute (g)','e.g. 20'],['b','Volume of the whole solution (mL)','e.g. 250']]:[['a','Volume of solute (mL)','e.g. 40'],['b','Volume of the whole solution (mL)','e.g. 200']])]}
  return[['sub','Solute formula (like NaCl) or molar mass','e.g. NaCl','text'],['sol','Solvent formula (or molar mass)','H2O','topt'],['a','Mass of solute (g)','e.g. 10'],['b','Mass of solvent (g)','e.g. 100']]},
 run:(h,f)=>{const md=h.md||'unit';
  if(md==='unit'){const k=h.ku||'gL',v=f.n('v');if(!(v>0))return 'The value must be a positive number.';let M=null;if(f.raw('sub')!==''){const mo=C.molar(f.raw('sub'));if(mo.err)return mo.err;M=mo.M}const rho=f.raw('rho')===''?null:f.n('rho');if(rho!==null&&!(rho>0))return 'The density must be a positive number.';
   if(k==='M'&&M===null)return 'To convert from mol/L, enter the formula or molar mass of the solute.';if(k==='pm'&&rho===null)return 'To convert from percent by mass, enter the density of the solution in g/mL.';
   let gL,st=[];if(k==='gL'){gL=v}else if(k==='M'){gL=v*M;st.push('Mass concentration: ⟦g/L = mol/L × M = '+G(v,6)+' × '+G(M,6)+' = '+G(gL,6)+' g/L⟧')}else if(k==='pw'){gL=v*10;st.push('Percent w/v means grams per 100 mL, so multiply by 10 for grams per litre: ⟦'+G(v,6)+' × 10 = '+G(gL,6)+' g/L⟧')}else if(k==='pm'){gL=v/100*rho*1000;st.push('1 L of solution has mass density × 1000 g, and the solute is '+G(v,5)+'% of it: ⟦g/L = % / 100 × ρ × 1000 = '+G(v,5)+' / 100 × '+G(rho,5)+' × 1000 = '+G(gL,6)+' g/L⟧')}else{gL=v/1000;st.push('1 mg/L = 0.001 g/L: ⟦'+G(v,6)+' / 1000 = '+G(gL,6)+' g/L⟧')}
   const rows=[['Grams per litre',G(gL,6)+' g/L'],['Milligrams per millilitre',G(gL,6)+' mg/mL'],['Percent w/v (g per 100 mL)',G(gL/10,6)+' %'],['Parts per million (mg/L)',G(gL*1000,6)+' mg/L'],['Moles per litre',M!==null?G(gL/M,6)+' mol/L':'enter the formula to see this'],['Percent by mass (w/w)',rho!==null?G(gL/(rho*1000)*100,6)+' %':'enter the density to see this']];
   if(M!==null)st.push('Moles per litre: ⟦c = g/L / M = '+G(gL,6)+' / '+G(M,6)+' = '+G(gL/M,6)+' mol/L⟧');if(rho!==null)st.push('Percent by mass: ⟦% w/w = g/L / (ρ × 1000) × 100 = '+G(gL/(rho*1000)*100,6)+'%⟧');
   return fin({text:G(gL,6)+' g/L',steps:st.length?st:['Already in g/L.'],info:rows,infoTitle:'The same concentration in every unit'},{cards:[['g/L',G(gL,5)],['% w/v',G(gL/10,5)],['ppm (mg/L)',G(gL*1000,5)],['mol/L',M!==null?G(gL/M,5):'n/a']]})}
  if(md==='mix'){const k=h.km||'w',a=f.n('a'),b=f.n('b');if(!(a>0&&b>0))return 'Both amounts must be positive numbers.';if(a>b)return 'The solute cannot be larger than the whole solution.';const p=a/b*100;
   const st=k==='w'?['Percent by mass: ⟦% w/w = mass of solute / mass of solution × 100 = '+G(a,6)+' / '+G(b,6)+' × 100 = '+G(p,6)+'%⟧']:k==='v'?['Percent weight per volume: ⟦% w/v = grams of solute / mL of solution × 100 = '+G(a,6)+' / '+G(b,6)+' × 100 = '+G(p,6)+'%⟧','Grams per litre: ⟦'+G(a,6)+' g / '+G(b/1000,6)+' L = '+G(a/b*1000,6)+' g/L⟧']:['Percent by volume: ⟦% v/v = volume of solute / volume of solution × 100 = '+G(a,6)+' / '+G(b,6)+' × 100 = '+G(p,6)+'%⟧'];
   const info=[['Percentage',G(p,6)+' %'],['Fraction',G(a/b,6)],['Parts per million',G(a/b*1e6,6)+' ppm']];if(k==='v')info.push(['Grams per litre',G(a/b*1000,6)+' g/L']);info.push(['Amount of other components',G(b-a,6)+(k==='w'?' g':' mL')+' ('+G(100-p,6)+'%)']);
   return fin({text:(k==='w'?'% w/w = ':k==='v'?'% w/v = ':'% v/v = ')+G(p,6)+'%',steps:st,info,infoTitle:'More about this concentration'},{cards:[['Percentage',G(p,5)+'%',0,1],['ppm',G(a/b*1e6,5)]],draw:cv=>bar(cv,[{v:a,t:'solute '+G(p,4)+'%'},{v:b-a,t:'rest '+G(100-p,4)+'%'}],'Share of the solution')})}
  const m1=C.molar(f.raw('sub')),m2=C.molar(f.raw('sol')===''?'H2O':f.raw('sol'));if(m1.err)return m1.err;if(m2.err)return m2.err;const a=f.n('a'),b=f.n('b');if(!(a>0&&b>0))return 'Both masses must be positive numbers.';
  const n1=a/m1.M,n2=b/m2.M,x1=n1/(n1+n2),x2=1-x1,mol=n1/(b/1000),pm=a/(a+b)*100;
  return fin({text:'Molality = '+G(mol,6)+' mol/kg',steps:['Moles of solute: ⟦n₁ = '+G(a,5)+' / '+G(m1.M,6)+' = '+G(n1,6)+' mol⟧','Moles of solvent: ⟦n₂ = '+G(b,5)+' / '+G(m2.M,6)+' = '+G(n2,6)+' mol⟧','Molality = moles of solute per kilogram of solvent: ⟦m = n₁ / kg solvent = '+G(n1,6)+' / '+G(b/1000,6)+' = '+G(mol,6)+' mol/kg⟧','Mole fraction of solute: ⟦x₁ = n₁ / (n₁ + n₂) = '+G(x1,6)+'⟧'],info:[['Molality',G(mol,6)+' mol/kg'],['Mole fraction of solute',G(x1,6)],['Mole fraction of solvent',G(x2,6)],['Percent by mass of solute',G(pm,6)+' %'],['Moles of solute / solvent',G(n1,6)+' / '+G(n2,6)+' mol']],infoTitle:'More about this solution'},{cards:[['Molality',G(mol,5)+' mol/kg',0,1],['x solute',G(x1,5)],['x solvent',G(x2,5)],['% by mass',G(pm,5)+'%']]})}});
})();

/* ================= GAS LAWS CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,{G,D,sub,cvs,tx,fin,bars,mkTool,table}=X,R=C.R;
const PU={kPa:[1000,'kPa'],Pa:[1,'Pa'],atm:[101325,'atm'],mmHg:[133.322368,'mmHg'],bar:[1e5,'bar'],psi:[6894.757,'psi']};
const VU={L:[1e-3,'L'],mL:[1e-6,'mL'],m3:[1,'m³']};
const TUo={K:'K',C:'°C',F:'°F'};
const toK=(v,u)=>u==='C'?v+273.15:u==='F'?(v-32)*5/9+273.15:v,fromK=(k,u)=>u==='C'?k-273.15:u==='F'?(k-273.15)*9/5+32:k;
const sel=(id,l,op)=>[id,l,'','selh',op],uo=o=>Object.keys(o).map(k=>[k,Array.isArray(o[k])?o[k][1]:o[k]]);
const LAWS={boyle:{vars:['P1','V1','P2','V2'],lhs:['P1','V1'],rhs:['P2','V2'],f:'P₁ × V₁ = P₂ × V₂',n:"Boyle’s law (constant temperature)"},
 charles:{vars:['V1','T1','V2','T2'],lhs:['V1','T2'],rhs:['V2','T1'],f:'V₁ / T₁ = V₂ / T₂',n:"Charles’s law (constant pressure)"},
 gay:{vars:['P1','T1','P2','T2'],lhs:['P1','T2'],rhs:['P2','T1'],f:'P₁ / T₁ = P₂ / T₂',n:"Gay-Lussac’s law (constant volume)"},
 avog:{vars:['V1','n1','V2','n2'],lhs:['V1','n2'],rhs:['V2','n1'],f:'V₁ / n₁ = V₂ / n₂',n:"Avogadro’s law (constant temperature and pressure)"},
 comb:{vars:['P1','V1','T1','P2','V2','T2'],lhs:['P1','V1','T2'],rhs:['P2','V2','T1'],f:'P₁ × V₁ / T₁ = P₂ × V₂ / T₂',n:'Combined gas law'}};
const NAME={P:'pressure',V:'volume',T:'temperature',n:'amount of gas (mol)'};
const lab=(v,h)=>{const t=v[0],i=v.slice(1);return(t==='n'?'Amount of gas':{P:'Pressure',V:'Volume',T:'Temperature'}[t])+(i?' '+(i==='1'?'at the start':'at the end')+' ('+t+sub(i)+')':'')+({P:' in '+PU[h.pu||'kPa'][1],V:' in '+VU[h.vu||'L'][1],T:' in '+TUo[h.tu||'K'],n:' (mol)'}[t])};
const UN=h=>[sel('pu','Pressure unit',uo(PU)),sel('vu','Volume unit',uo(VU)),sel('tu','Temperature unit',uo(TUo))];
const needU=vars=>({P:vars.some(v=>v[0]==='P'),V:vars.some(v=>v[0]==='V'),T:vars.some(v=>v[0]==='T')});
const PLACE={P:'e.g. 101.3',V:'e.g. 2.0',T:'e.g. 25',n:'e.g. 1'};
const toSI=(v,x,h)=>v[0]==='P'?x*PU[h.pu||'kPa'][0]:v[0]==='V'?x*VU[h.vu||'L'][0]:v[0]==='T'?toK(x,h.tu||'K'):x;
const fromSI=(v,x,h)=>v[0]==='P'?x/PU[h.pu||'kPa'][0]:v[0]==='V'?x/VU[h.vu||'L'][0]:v[0]==='T'?fromK(x,h.tu||'K'):x;
const unitOf=(v,h)=>({P:PU[h.pu||'kPa'][1],V:VU[h.vu||'L'][1],T:TUo[h.tu||'K'],n:'mol'}[v[0]]);
const show=(v,si,h)=>{let x=fromSI(v,si,h);if(v[0]==='T')x=+x.toFixed(3);return G(x,6)+' '+unitOf(v,h)};
const parseLines=(txt)=>{const out=[];txt.split(/\n+/).map(s=>s.trim()).filter(Boolean).forEach((ln,i)=>{const t=ln.split(/[\s:,;=]+/).filter(Boolean),num=M.qIn(t[t.length-1].replace(/−/g,'-').replace(/%$/,''));if(!num)return;out.push({name:t.length>1?t.slice(0,-1).join(' '):'Gas '+(i+1),v:num.val()})});return out};
mkTool('gas-laws-calculator',{cols:2,heads:[{id:'md',label:'Which gas law?',opts:[['ideal','Ideal gas law: PV = nRT'],['boyle',"Boyle’s law: P₁V₁ = P₂V₂"],['charles',"Charles’s law: V₁/T₁ = V₂/T₂"],['gay',"Gay-Lussac’s law: P₁/T₁ = P₂/T₂"],['comb','Combined gas law'],['avog',"Avogadro’s law: V₁/n₁ = V₂/n₂"],['dalton',"Dalton’s law of partial pressures"],['graham',"Graham’s law of effusion"],['dens','Gas density and molar mass']]}],
 hint:'Temperatures are converted to kelvin for you. The gas laws only work with absolute temperature.',
 fields:h=>{const md=h.md||'ideal';
  if(md==='ideal'||LAWS[md]){const vars=md==='ideal'?['P','V','n','T']:LAWS[md].vars,fk='f_'+md,fd=h[fk]||vars[vars.length-1],nu=needU(vars),u=UN(h).filter((x,i)=>[nu.P,nu.V,nu.T][i]);
   return[sel(fk,'What do you want to find?',vars.map(v=>[v,(v[0]==='n'?'Amount of gas':NAME[v[0]][0].toUpperCase()+NAME[v[0]].slice(1))+(v.length>1&&v[0]!=='n'?(v[1]==='1'?' at the start':' at the end'):'')+' ('+v[0]+(v.length>1?sub(v.slice(1)):'')+')'])),...vars.filter(v=>v!==fd).map(v=>[v,lab(v,h),PLACE[v[0]]]),...u]}
  if(md==='dalton'){const k=h.kd||'x';return[sel('kd','What do you know?',[['x','The total pressure and the amount of each gas'],['p','The partial pressure of each gas']]),['g',k==='x'?'One gas per line: name and amount (moles, percent or fraction)':'One gas per line: name and partial pressure','N2 78\nO2 21\nAr 1','area'],...(k==='x'?[['P','Total pressure in '+PU[h.pu||'kPa'][1],'e.g. 101.3']]:[]),sel('pu','Pressure unit',uo(PU))]}
  if(md==='graham'){const k=h.kg||'r';return[sel('kg','What do you want to find?',[['r','How much faster one gas effuses'],['M','The molar mass of an unknown gas']]),['ma','Gas A: formula or molar mass','e.g. H2','text'],...(k==='r'?[['mb','Gas B: formula or molar mass','e.g. O2','text']]:[['rr','Rate of gas A ÷ rate of the unknown gas','e.g. 4']])]}
  const k=h.kn||'r';return[sel('kn','What do you want to find?',[['r','Density of a gas'],['M','Molar mass from the density']]),...(k==='r'?[['sub','Gas formula or molar mass','e.g. CO2','text']]:[['rho','Density in g/L','e.g. 1.96']]),['P','Pressure in '+PU[h.pu||'kPa'][1],'e.g. 101.325'],['T','Temperature in '+TUo[h.tu||'K'],'e.g. 0'],sel('pu','Pressure unit',uo(PU)),sel('tu','Temperature unit',uo(TUo))]},
 run:(h,f)=>{const md=h.md||'ideal';
  if(md==='ideal'||LAWS[md]){const law=LAWS[md],vars=md==='ideal'?['P','V','n','T']:law.vars,fd=h['f_'+md]||vars[vars.length-1],val={},st=[];
   for(const v of vars){if(v===fd)continue;const x=f.n(v);if(!(Number.isFinite(x)))return null;const si=toSI(v,x,h);if(v[0]==='T'?!(si>0):!(si>0))return v[0]==='T'?'Temperature must be above absolute zero (0 K = −273.15 °C).':'The '+NAME[v[0]].replace(' (mol)','')+' must be a positive number.';val[v]=si;
    if(v[0]==='T'&&(h.tu||'K')!=='K')st.push(v+' in kelvin: ⟦'+G(x,6)+' '+unitOf(v,h)+' → '+G(si,6)+' K⟧');else if(v[0]==='P'&&(h.pu||'kPa')!=='kPa'&&md==='ideal')st.push(v+' in pascals: ⟦'+G(x,6)+' '+unitOf(v,h)+' = '+G(si,7)+' Pa⟧');else if(v[0]==='V'&&md==='ideal'&&(h.vu||'L')!=='m3')st.push(v+' in cubic metres: ⟦'+G(x,6)+' '+unitOf(v,h)+' = '+G(si,7)+' m³⟧')}
   let res,form,sub_;
   if(md==='ideal'){form='Ideal gas law: ⟦P V = n R T⟧ with R = 8.314 J/(mol·K)';const{P,V,n,T}=val;res=fd==='P'?n*R*T/V:fd==='V'?n*R*T/P:fd==='n'?P*V/(R*T):P*V/(n*R);
    sub_=fd==='P'?'⟦P = nRT / V = '+G(n,5)+' × 8.314 × '+G(T,5)+' / '+G(V,5)+' = '+G(res,6)+' Pa⟧':fd==='V'?'⟦V = nRT / P = '+G(n,5)+' × 8.314 × '+G(T,5)+' / '+G(P,5)+' = '+G(res,6)+' m³⟧':fd==='n'?'⟦n = PV / RT = '+G(P,5)+' × '+G(V,5)+' / (8.314 × '+G(T,5)+') = '+G(res,6)+' mol⟧':'⟦T = PV / nR = '+G(P,5)+' × '+G(V,5)+' / ('+G(n,5)+' × 8.314) = '+G(res,6)+' K⟧'}
   else{form=law.n+': ⟦'+law.f+'⟧ (temperatures in kelvin)';const inL=law.lhs.includes(fd),num=(inL?law.rhs:law.lhs).reduce((s,v)=>s*val[v],1),den=(inL?law.lhs:law.rhs).filter(v=>v!==fd).reduce((s,v)=>s*(val[v]),1);res=num/den;
    sub_='Rearrange for '+fd+': ⟦'+fd+' = '+(inL?law.rhs:law.lhs).join(' × ')+(den!==1?' / '+(inL?law.lhs:law.rhs).filter(v=>v!==fd).join(' × '):'')+'⟧ and substitute: ⟦'+fd+' = '+(inL?law.rhs:law.lhs).map(v=>G(val[v],5)).join(' × ')+((inL?law.lhs:law.rhs).filter(v=>v!==fd).length?' / '+(inL?law.lhs:law.rhs).filter(v=>v!==fd).map(v=>G(val[v],5)).join(' × '):'')+' = '+G(res,6)+'⟧ (in the units used above)'}
   if(!(res>0)||!isFinite(res))return 'These values do not give a valid answer. Check that none of them is zero.';val[fd]=res;
   const out=show(fd,res,h);st.unshift(form);st.push(sub_);if(fd[0]==='T')st.push('Convert back: ⟦'+G(res,6)+' K = '+G(fromK(res,'C'),6)+' °C = '+G(fromK(res,'F'),6)+' °F⟧');if(fd[0]==='P'||fd[0]==='V'&&md==='ideal')st.push('In your units: ⟦'+out+'⟧');
   const info=vars.map(v=>[NAME[v[0]][0].toUpperCase()+NAME[v[0]].slice(1).replace(' (mol)','')+(v.length>1?' '+v.slice(1):''),show(v,val[v],h)+(v[0]==='T'&&(h.tu||'K')!=='K'?'  ('+G(val[v],6)+' K)':'')]);
   let draw;const T0=(x,y,t)=>({x,y,t});
   if(md==='boyle'){const P1=val.P1,V1=val.V1,P2=val.P2,V2=val.V2,k=P1*V1;draw=cv=>X.plot(cv,[{f:v=>v<=0?NaN:fromSI('P1',k/(v),h)}],[T0(fromSI('V1',V1,h),fromSI('P1',P1,h),'1'),T0(fromSI('V1',V2,h),fromSI('P1',P2,h),'2')],X.domain([0,fromSI('V1',Math.max(V1,V2)*1.4,h),fromSI('V1',V1,h)]))}
   else if(md==='charles'||md==='gay'){const a=md==='charles'?'V':'P',x1=val[a+'1'],x2=val[a+'2'],t1=val.T1,t2=val.T2,s=x1/t1;draw=cv=>X.plot(cv,[{f:t=>t<0?NaN:fromSI(a+'1',s*t,h)}],[T0(t1,fromSI(a+'1',x1,h),'1'),T0(t2,fromSI(a+'1',x2,h),'2')],X.domain([0,Math.max(t1,t2)*1.3,t1]))}
   else if(md==='avog'){const s=val.V1/val.n1;draw=cv=>X.plot(cv,[{f:n=>n<0?NaN:fromSI('V1',s*n,h)}],[T0(val.n1,fromSI('V1',val.V1,h),'1'),T0(val.n2,fromSI('V1',val.V2,h),'2')],X.domain([0,Math.max(val.n1,val.n2)*1.3,val.n1]))}
   else if(md==='ideal'&&val.n&&val.T){const k=val.n*R*val.T;draw=cv=>X.plot(cv,[{f:v=>v<=0?NaN:fromSI('P',k/v,h)}],[T0(fromSI('V',val.V,h),fromSI('P',val.P,h),'your gas')],X.domain([0,fromSI('V',val.V*2,h),fromSI('V',val.V,h)]))}
   return fin({text:(fd[0]==='n'?'n':fd)+' = '+out,steps:st,info,infoTitle:'All the values'},{cards:[[NAME[fd[0]][0].toUpperCase()+NAME[fd[0]].slice(1).replace(' (mol)','')+(fd.length>1?' '+fd.slice(1):''),out,0,1],...(md==='ideal'?[['Check','PV = '+G(val.P*val.V,5)+' J']]:[])],draw})}
  if(md==='dalton'){const k=h.kd||'x',L=parseLines(f.raw('g'));if(L.length<2)return 'Enter at least two gases, one per line, like N2 78.';if(L.some(x=>!(x.v>=0)))return 'Amounts cannot be negative.';const pu=h.pu||'kPa',s=L.reduce((a,b)=>a+b.v,0);if(!(s>0))return 'The amounts must add up to more than 0.';
   let Pt,rows,st;if(k==='x'){Pt=f.n('P');if(!(Pt>0))return 'The total pressure must be a positive number.';rows=L.map(x=>({n:x.name,a:x.v,x:x.v/s,p:x.v/s*Pt}));st=['Dalton’s law: each gas contributes its share of the total pressure. ⟦Pᵢ = xᵢ × P_total⟧ where xᵢ is the mole fraction','Mole fractions: ⟦xᵢ = amountᵢ / total amount⟧ with total = '+G(s,6),...rows.map(r=>'⟦P('+r.n+') = '+G(r.x,5)+' × '+G(Pt,6)+' = '+G(r.p,6)+' '+PU[pu][1]+'⟧')]}
   else{Pt=s;rows=L.map(x=>({n:x.name,a:x.v,x:x.v/s,p:x.v}));st=['Dalton’s law: ⟦P_total = P₁ + P₂ + P₃ + …⟧','Add the partial pressures: ⟦P_total = '+L.map(x=>G(x.v,5)).join(' + ')+' = '+G(Pt,6)+' '+PU[pu][1]+'⟧','Mole fraction of each gas = its partial pressure / total pressure.']}
   const T=table(['Gas',k==='x'?'Amount':'Pressure','Mole fraction','Partial pressure ('+PU[pu][1]+')'],rows.map(r=>[r.n,G(r.a,5),G(r.x,5),G(r.p,6)]),{foot:['Total',G(s,5),'1',G(Pt,6)]});
   return fin({text:'Total pressure = '+G(Pt,6)+' '+PU[pu][1],steps:st,info:[['Gases',String(L.length)],['Largest share',rows.reduce((a,b)=>b.p>a.p?b:a).n+' ('+G(rows.reduce((a,b)=>b.p>a.p?b:a).x*100,4)+'%)']],infoTitle:'More about this mixture'},{cards:[['Total pressure',G(Pt,5)+' '+PU[pu][1],0,1],['Gases',String(L.length)]],tbl:T,draw:cv=>bars(cv,{l:rows.map(r=>r.n),v:rows.map(r=>r.p),title:'Partial pressure of each gas ('+PU[pu][1]+')',ratio:.55,fmt:y=>G(y,3)})})}
  if(md==='graham'){const k=h.kg||'r',a=C.molar(f.raw('ma'));if(a.err)return a.err;
   if(k==='r'){const b=C.molar(f.raw('mb'));if(b.err)return b.err;const r=Math.sqrt(b.M/a.M);return fin({text:'Rate A ÷ Rate B = '+G(r,6),steps:['Graham’s law: ⟦rate A / rate B = √(M_B / M_A)⟧','Substitute: ⟦√('+G(b.M,6)+' / '+G(a.M,6)+') = '+G(r,6)+'⟧'],info:[['Molar masses','A: '+G(a.M,6)+' g/mol, B: '+G(b.M,6)+' g/mol'],['Faster gas',r>1?'Gas A effuses '+G(r,4)+' times faster than gas B':r<1?'Gas B effuses '+G(1/r,4)+' times faster than gas A':'Both effuse at the same rate'],['Time for the same amount','Gas A takes '+G(1/r,4)+' times as long as gas B']],infoTitle:'More about effusion'},{cards:[['Rate A ÷ Rate B',G(r,5),0,1],['M(A)',G(a.M,5)],['M(B)',G(b.M,5)]]})}
   const rr=f.n('rr');if(!(rr>0))return 'The rate ratio must be a positive number.';const Mb=a.M*rr*rr;return fin({text:'Molar mass = '+G(Mb,6)+' g/mol',steps:['Graham’s law: ⟦rate A / rate B = √(M_B / M_A)⟧','Square both sides and rearrange: ⟦M_B = M_A × (rate A / rate B)²⟧','Substitute: ⟦M_B = '+G(a.M,6)+' × '+G(rr,5)+'² = '+G(Mb,6)+' g/mol⟧'],info:[['Unknown gas molar mass',G(Mb,6)+' g/mol']],infoTitle:'More'},{cards:[['Unknown molar mass',G(Mb,5)+' g/mol',0,1]]})}
  const k=h.kn||'r',pu=h.pu||'kPa',tu=h.tu||'K',P=f.n('P')*PU[pu][0],T=toK(f.n('T'),tu);if(!(P>0))return 'The pressure must be a positive number.';if(!(T>0))return 'The temperature must be above absolute zero.';
  if(k==='r'){const mo=C.molar(f.raw('sub'));if(mo.err)return mo.err;const rho=P*mo.M/(R*T)/1000;return fin({text:'Density = '+G(rho,6)+' g/L',steps:['Rearrange the ideal gas law with n = m / M: ⟦ρ = P M / (R T)⟧','Substitute (P in pascals, T in kelvin, then divide by 1000 to get g/L): ⟦ρ = '+G(P,6)+' × '+G(mo.M,6)+' / (8.314 × '+G(T,6)+') / 1000 = '+G(rho,6)+' g/L⟧'],info:[['Density',G(rho,6)+' g/L  =  '+G(rho,6)+' kg/m³'],['Molar mass',G(mo.M,6)+' g/mol'],['Compared with air (about 1.2 g/L at room conditions)',G(rho/1.2,3)+' times as dense']],infoTitle:'More about this gas'},{cards:[['Density',G(rho,5)+' g/L',0,1]]})}
  const rho=f.n('rho');if(!(rho>0))return 'The density must be a positive number.';const Mm=rho*1000*R*T/P;return fin({text:'Molar mass = '+G(Mm,6)+' g/mol',steps:['Rearrange: ⟦M = ρ R T / P⟧','Substitute (ρ in g/m³ = g/L × 1000): ⟦M = '+G(rho*1000,6)+' × 8.314 × '+G(T,6)+' / '+G(P,6)+' = '+G(Mm,6)+' g/mol⟧'],info:[['Molar mass',G(Mm,6)+' g/mol']],infoTitle:'More'},{cards:[['Molar mass',G(Mm,5)+' g/mol',0,1]]})}});
})();

/* ================= STOICHIOMETRY CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,{G,D,fin,bars,mkTool,table}=X;
const VM=[['22.414','0 °C and 1 atm (22.414 L/mol)'],['22.4','0 °C and 1 atm, rounded (22.4 L/mol)'],['24.465','25 °C and 1 atm (24.465 L/mol)'],['24','Room conditions, rounded (24 L/mol)']];
const key=s=>String(s).replace(/\s+/g,'').replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-8320)).replace(/\((s|l|g|aq)\)$/i,'');
mkTool('stoichiometry-calculator',{cols:1,heads:[],hint:'Coefficients are optional: if the equation is unbalanced (or has no coefficients) it is balanced for you. Add (g) after a gas to get its volume.',
 fields:h=>[['eq','Chemical equation','C3H8(g) + O2(g) -> CO2(g) + H2O(l)','text'],['sp','Formula of the substance you know','e.g. C3H8','text'],['a','Amount of that substance','e.g. 22'],['au','Unit of the amount','','sel',[['g','grams (g)'],['mol','moles (mol)'],['kg','kilograms (kg)'],['mg','milligrams (mg)'],['N','particles'],['L','litres of gas'],['mL','millilitres of gas']]],['vm','Molar volume of gases','','sel',VM]],
 run:(h,f)=>{const e=C.parseEq(f.raw('eq'));if(e.err)return e.err;const all=[...e.L.map(x=>({...x,role:'Reactant'})),...e.R.map(x=>({...x,role:'Product'}))],ks=key(f.raw('sp'));let ref=all.find(x=>key(x.f)===ks);
  if(!ref){const p=C.parse(f.raw('sp'));if(p.err)return 'The substance you know ('+f.raw('sp')+') must be written like a formula, for example C3H8.';ref=all.find(x=>JSON.stringify(Object.entries(x.counts).sort())===JSON.stringify(Object.entries(p.counts).sort()))}
  if(!ref)return 'I cannot find "'+f.raw('sp')+'" in the equation. The substances are: '+all.map(x=>C.disp(x.f)).join(', ')+'.';
  const a=f.n('a'),au=f.raw('au'),vm=+f.raw('vm');if(!(a>0))return 'The amount must be a positive number.';
  let nk,st=[];const beq=C.eqText(e);st.push((e.auto?'The equation was not balanced, so it has been balanced: ':'Balanced equation: ')+beq);
  if(au==='mol'){nk=a}else if(au==='g'||au==='kg'||au==='mg'){const g=a*(au==='kg'?1000:au==='mg'?.001:1);nk=g/ref.mass;st.push('Moles of '+C.disp(ref.f)+': ⟦n = m / M = '+G(g,6)+' / '+G(ref.mass,6)+' = '+G(nk,6)+' mol⟧')}else if(au==='N'){nk=a/C.NA;st.push('Moles: ⟦n = N / Nₐ = '+G(nk,6)+' mol⟧')}else{const L=au==='mL'?a/1000:a;nk=L/vm;st.push('Moles of gas: ⟦n = V / Vm = '+G(L,6)+' / '+G(vm,5)+' = '+G(nk,6)+' mol⟧')}
  st.push('Mole ratio from the coefficients: ⟦n(X) = n('+C.disp(ref.f)+') × coefficient(X) / coefficient('+C.disp(ref.f)+')⟧ with coefficient('+C.disp(ref.f)+') = '+ref.co);
  const hasG=all.some(x=>x.st==='g');all.forEach(x=>{x.n=nk*x.co/ref.co;x.m=x.n*x.mass;x.V=x.n*vm});
  const mr=all.filter(x=>x.role==='Reactant').reduce((s,x)=>s+x.m,0),mp=all.filter(x=>x.role==='Product').reduce((s,x)=>s+x.m,0);
  const rows=all.map(x=>[C.disp(x.f)+(x.st?'('+x.st+')':''),x.role,String(x.co),G(x.n,6),G(x.m,6),hasG?(x.st==='g'?G(x.V,6):'—'):G(x.V,6)]);
  const T=table(['Substance','Role','Coeff.','Moles','Mass (g)',hasG?'Gas volume (L)':'Volume if a gas (L)'],rows,{hl:i=>all[i]===ref});
  all.filter(x=>x!==ref).forEach(x=>st.push('⟦n('+C.disp(x.f)+') = '+G(nk,5)+' × '+x.co+' / '+ref.co+' = '+G(x.n,6)+' mol⟧, mass ⟦'+G(x.n,5)+' × '+G(x.mass,6)+' = '+G(x.m,6)+' g⟧'));
  const ratio=all.filter(x=>x!==ref).slice(0,4).map(x=>G(x.co/ref.co,5)+' mol '+C.disp(x.f)).join(', ');
  return fin({text:beq,steps:st,check:['Check: the reactants have a total mass of '+G(mr,6)+' g and the products '+G(mp,6)+' g. Mass is conserved.'],info:[['Known substance',C.disp(ref.f)+': '+G(nk,6)+' mol = '+G(ref.m,6)+' g'],['For every 1 mol of '+C.disp(ref.f),ratio],['Total mass of reactants / products',G(mr,6)+' g / '+G(mp,6)+' g']],infoTitle:'More about this reaction'},{cards:[['Moles of '+C.disp(ref.f),G(nk,5)+' mol',0,1],['Reactants',G(mr,5)+' g'],['Products',G(mp,5)+' g']],tbl:T,draw:cv=>bars(cv,{l:all.map(x=>C.disp(x.f)),v:all.map(x=>x.m),hl:i=>all[i].role==='Product',title:'Mass of each substance in grams (orange = products)',ratio:.6,fmt:y=>G(y,3)})})}});
})();

/* ================= DILUTION CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,cvs,tx,line,fin,mkTool,table}=X;
const VU=['vu','Volume unit','','sel',[['mL','millilitres (mL)'],['L','litres (L)'],['µL','microlitres (µL)']]];
const sel=(id,l,op)=>[id,l,'','selh',op];
const split=(cv,a,b,la,lb,title,ca,cb)=>{const{g,W,H,P}=cvs(cv,.42),L=16,w=W-2*L,t=a+b;tx(g,title,W/2,22,{c:P.text,s:12});g.fillStyle=P.accent;g.fillRect(L,38,w*a/t,40);g.fillStyle=P.teal+'66';g.fillRect(L+w*a/t,38,w*b/t,40);g.strokeStyle=P.text;g.lineWidth=1.5;g.strokeRect(L,38,w,40);
 tx(g,la,L+4,100,{c:P.text,s:12,a:'left'});tx(g,lb,W-L-4,100,{c:P.text,s:12,a:'right'});if(ca)tx(g,ca,L+w*a/t/2,62,{c:'#000',s:11});if(cb)tx(g,cb,L+w*a/t+w*b/t/2,62,{c:P.text,s:11})};
const tubes=(cv,C0,df,n)=>{const{g,W,H,P}=cvs(cv,.5),k=n+1,tw=Math.min(40,(W-20)/k-6),gap=(W-k*tw)/(k+1);tx(g,'Serial dilution: colour fades with each step (illustration)',W/2,18,{c:P.text,s:12});
 for(let i=0;i<k;i++){const x=gap+i*(tw+gap),y=36,h=H-96,al=Math.max(.12,1-.88*i/Math.max(1,n));g.fillStyle=P.accent;g.globalAlpha=Math.min(1,al);g.fillRect(x+2,y+h*.2,tw-4,h*.8-3);g.globalAlpha=1;g.strokeStyle=P.text;g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h);g.lineTo(x+tw,y+h);g.lineTo(x+tw,y);g.stroke();
  tx(g,i?String(i):'stock',x+tw/2,y+h+16,{c:P.text,s:11});tx(g,G(C0/Math.pow(df,i),3),x+tw/2,y+h+32,{c:P.muted,s:10,w:'400'})}};
mkTool('dilution-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['cv','Dilute a stock solution: C₁V₁ = C₂V₂'],['sd','Plan a serial dilution'],['mix','Mix two solutions']]}],
 hint:'Concentrations can be in any unit (M, mM, %, g/L, ppm), as long as you use the same unit for every concentration.',
 fields:h=>{const md=h.md||'cv';
  if(md==='cv'){const fd=h.f_cv||'V1',all=[['C1','Stock (starting) concentration','e.g. 12'],['V1','Volume of stock to take','e.g. 10'],['C2','Final (diluted) concentration','e.g. 0.5'],['V2','Final volume','e.g. 250']];return[sel('f_cv','What do you want to find?',[['V1','The volume of stock to take (V₁)'],['C2','The final concentration (C₂)'],['V2','The final volume (V₂)'],['C1','The stock concentration (C₁)']]),...all.filter(a=>a[0]!==fd),VU]}
  if(md==='sd')return[['C0','Starting (stock) concentration','e.g. 100'],['df','Dilution factor at each step (10 means 1 in 10)','e.g. 10'],['n','Number of dilution steps','e.g. 5'],['Vf','Final volume in each tube (mL, optional)','e.g. 10','opt']];
  return[['C1','Concentration of solution 1','e.g. 2'],['V1','Volume of solution 1','e.g. 100'],['C2','Concentration of solution 2','e.g. 0.5'],['V2','Volume of solution 2','e.g. 300'],VU]},
 run:(h,f)=>{const md=h.md||'cv',vu=f.raw('vu')||'mL',u=vl_(vu);function vl_(x){return x}
  if(md==='cv'){const fd=h.f_cv||'V1',v={C1:f.has('C1')?f.n('C1'):null,V1:f.has('V1')?f.n('V1'):null,C2:f.has('C2')?f.n('C2'):null,V2:f.has('V2')?f.n('V2'):null};for(const k in v)if(k!==fd&&!(v[k]>0))return 'Every value must be a positive number.';
   const st=['Dilution equation: the amount of solute stays the same, so ⟦C₁ × V₁ = C₂ × V₂⟧'];
   if(fd==='C2'){v.C2=v.C1*v.V1/v.V2;st.push('⟦C₂ = C₁ × V₁ / V₂ = '+G(v.C1,5)+' × '+G(v.V1,5)+' / '+G(v.V2,5)+' = '+G(v.C2,6)+'⟧')}else if(fd==='V2'){v.V2=v.C1*v.V1/v.C2;st.push('⟦V₂ = C₁ × V₁ / C₂ = '+G(v.C1,5)+' × '+G(v.V1,5)+' / '+G(v.C2,5)+' = '+G(v.V2,6)+' '+u+'⟧')}else if(fd==='C1'){v.C1=v.C2*v.V2/v.V1;st.push('⟦C₁ = C₂ × V₂ / V₁ = '+G(v.C2,5)+' × '+G(v.V2,5)+' / '+G(v.V1,5)+' = '+G(v.C1,6)+'⟧')}else{v.V1=v.C2*v.V2/v.C1;st.push('⟦V₁ = C₂ × V₂ / C₁ = '+G(v.C2,5)+' × '+G(v.V2,5)+' / '+G(v.C1,5)+' = '+G(v.V1,6)+' '+u+'⟧')}
   if(v.C2>v.C1*(1+1e-9)||v.V2<v.V1*(1-1e-9))return 'That is a concentration, not a dilution: the final solution must be less concentrated (C₂ ≤ C₁) and larger in volume (V₂ ≥ V₁). Check your numbers.';
   const solv=v.V2-v.V1,dfc=v.C1/v.C2;st.push('Solvent to add: ⟦V₂ − V₁ = '+G(v.V2,6)+' − '+G(v.V1,6)+' = '+G(solv,6)+' '+u+'⟧','Dilution factor: ⟦C₁ / C₂ = '+G(dfc,6)+'⟧ (a 1 in '+G(dfc,5)+' dilution)');
   const text=fd==='V1'?'Take '+G(v.V1,5)+' '+u+' of stock':fd==='C2'?'C₂ = '+G(v.C2,6):fd==='V2'?'V₂ = '+G(v.V2,6)+' '+u:'C₁ = '+G(v.C1,6);
   return fin({text,steps:st,check:['Check: C₁V₁ = '+G(v.C1*v.V1,6)+' and C₂V₂ = '+G(v.C2*v.V2,6)+'.'],info:[['Dilution factor',G(dfc,6)+'  (1 part stock in '+G(dfc,5)+' parts)'],['Volume of stock',G(v.V1,6)+' '+u],['Volume of solvent to add',G(solv,6)+' '+u],['Final volume',G(v.V2,6)+' '+u],['Method','Measure the stock, then add solvent until the total volume reaches '+G(v.V2,5)+' '+u+' (use a volumetric flask for accuracy).']],infoTitle:'How to make it'},{cards:[['Stock volume V₁',G(v.V1,5)+' '+u,0,fd==='V1'],['Solvent to add',G(solv,5)+' '+u],['Final volume V₂',G(v.V2,5)+' '+u,0,fd==='V2'],['Final conc. C₂',G(v.C2,5),0,fd==='C2']],draw:cv=>split(cv,v.V1,solv,'stock '+G(v.V1,4)+' '+u,'solvent '+G(solv,4)+' '+u,'Make '+G(v.V2,4)+' '+u+' at '+G(v.C2,4),G(v.C1,3),G(v.C2,3))})}
  if(md==='sd'){const C0=f.n('C0'),df=f.n('df'),n=f.n('n'),Vf=f.raw('Vf')===''?null:f.n('Vf');if(!(C0>0))return 'The starting concentration must be positive.';if(!(df>1))return 'The dilution factor must be greater than 1 (10 means a 1 in 10 dilution).';if(!Number.isInteger(n)||n<1||n>12)return 'The number of steps must be a whole number from 1 to 12.';if(Vf!==null&&!(Vf>0))return 'The tube volume must be positive.';
   const rows=[];for(let i=0;i<=n;i++)rows.push([i?'Tube '+i:'Stock',G(C0/Math.pow(df,i),6),G(Math.pow(df,i),6),i?'1 in '+G(Math.pow(df,i),6):'undiluted']);const Cn=C0/Math.pow(df,n);
   const st=['Each step divides the concentration by the dilution factor: ⟦Cₙ = C₀ / dfⁿ⟧','Substitute: ⟦C'+n+' = '+G(C0,5)+' / '+G(df,5)+'^'+n+' = '+G(Cn,6)+'⟧','Total dilution factor: ⟦dfⁿ = '+G(Math.pow(df,n),6)+'⟧'];const info=[['Final concentration',G(Cn,6)],['Total dilution factor',G(Math.pow(df,n),6)]];
   if(Vf!==null){const t=Vf/df;st.push('For a final volume of '+G(Vf,5)+' mL in each tube, transfer ⟦Vf / df = '+G(t,6)+' mL⟧ and add '+G(Vf-t,6)+' mL of diluent.');info.push(['Transfer volume',G(t,6)+' mL into '+G(Vf-t,6)+' mL of diluent'])}
   return fin({text:'Final concentration = '+G(Cn,6),steps:st,info,infoTitle:'About this series'},{cards:[['Final concentration',G(Cn,5),0,1],['Total dilution',G(Math.pow(df,n),5)+'×'],['Steps',String(n)]],tbl:table(['Tube','Concentration','Dilution factor','Dilution'],rows),draw:cv=>tubes(cv,C0,df,n)})}
  const C1=f.n('C1'),V1=f.n('V1'),C2=f.n('C2'),V2=f.n('V2');if(!(C1>=0&&C2>=0&&V1>0&&V2>0))return 'Volumes must be positive and concentrations zero or more.';const Cf=(C1*V1+C2*V2)/(V1+V2);
  return fin({text:'Final concentration = '+G(Cf,6),steps:['The amounts of solute add up and so do the volumes (assuming volumes are additive): ⟦Cf = (C₁V₁ + C₂V₂) / (V₁ + V₂)⟧','Substitute: ⟦Cf = ('+G(C1,5)+' × '+G(V1,5)+' + '+G(C2,5)+' × '+G(V2,5)+') / ('+G(V1,5)+' + '+G(V2,5)+') = '+G(Cf,6)+'⟧'],info:[['Total volume',G(V1+V2,6)+' '+u],['Total amount of solute (conc × vol)',G(C1*V1+C2*V2,6)],['Note','Real mixtures can change volume slightly, which is why precise work uses a volumetric flask.']],infoTitle:'More about this mixture'},{cards:[['Final concentration',G(Cf,5),0,1],['Total volume',G(V1+V2,5)+' '+u]],draw:cv=>split(cv,V1,V2,'solution 1: '+G(V1,4)+' '+u,'solution 2: '+G(V2,4)+' '+u,'Mixing gives '+G(V1+V2,4)+' '+u+' at '+G(Cf,4),G(C1,3),G(C2,3))})}});
})();

/* ================= pH CALCULATOR ================= */
(()=>{const X=TX.X,{G,D,cvs,tx,line,dot,fin,mkTool}=X,KW=1e-14,lg=Math.log10;
const ACIDS=[['acetic','Acetic acid, CH₃COOH (Ka = 1.8 × 10⁻⁵)',1.8e-5],['formic','Formic acid, HCOOH (Ka = 1.8 × 10⁻⁴)',1.8e-4],['benzoic','Benzoic acid (Ka = 6.3 × 10⁻⁵)',6.3e-5],['hf','Hydrofluoric acid, HF (Ka = 6.8 × 10⁻⁴)',6.8e-4],['nitrous','Nitrous acid, HNO₂ (Ka = 4.5 × 10⁻⁴)',4.5e-4],['hocl','Hypochlorous acid, HOCl (Ka = 3.0 × 10⁻⁸)',3.0e-8],['hcn','Hydrocyanic acid, HCN (Ka = 6.2 × 10⁻¹⁰)',6.2e-10],['carb','Carbonic acid, first Ka (4.3 × 10⁻⁷)',4.3e-7],['phos','Phosphoric acid, first Ka (7.1 × 10⁻³)',7.1e-3],['c','Another acid (type Ka or pKa)',null]];
const BASES=[['nh3','Ammonia, NH₃ (Kb = 1.8 × 10⁻⁵)',1.8e-5],['mea','Methylamine, CH₃NH₂ (Kb = 4.4 × 10⁻⁴)',4.4e-4],['pyr','Pyridine (Kb = 1.7 × 10⁻⁹)',1.7e-9],['c','Another base (type Kb or pKb)',null]];
/* pH of a weak acid (or base) of total concentration c with constant K, including water: solve h - Kw/h + Cb - c*K/(K+h) = 0 */
const solveH=(c,K,Cb)=>{Cb=Cb||0;const g=h=>h-KW/h+Cb-c*K/(K+h);let lo=-14,hi=1;for(let i=0;i<200;i++){const m=(lo+hi)/2;if(g(Math.pow(10,m))>0)hi=m;else lo=m}return Math.pow(10,(lo+hi)/2)};
const strongH=(net)=>(net+Math.sqrt(net*net+4*KW))/2;
const Kof=(h,f,pre,list,pre_default)=>{const id=h[pre]||pre_default;if(id!=='c')return list.find(x=>x[0]===id)[2];const v=f.n('K');return f.raw('kt')==='p'?Math.pow(10,-v):v};
const sel=(id,l,op)=>[id,l,'','selh',op];
const scale=(cv,ph,tag)=>{const{g,W,H,P}=cvs(cv,.56),a=16,w=W-32,y=84,x=v=>a+Math.max(0,Math.min(14,v))/14*w,gr=g.createLinearGradient(a,0,a+w,0);['#e8334a','#f08a2b','#f2d03b','#7cc24a','#2fa7a0','#3b6fd1','#7a4cc2'].forEach((c,i)=>gr.addColorStop(i/6,c));g.fillStyle=gr;g.fillRect(a,y,w,22);
 for(let v=0;v<=14;v+=2){line(g,x(v),y+22,x(v),y+28,P.text,1.2);tx(g,String(v),x(v),y+42,{c:P.muted,s:10,w:'400'})}tx(g,'acidic',a+2,y+58,{c:P.muted,s:10,w:'400',a:'left'});tx(g,'basic',a+w-2,y+58,{c:P.muted,s:10,w:'400',a:'right'});tx(g,'neutral',x(7),y+58,{c:P.muted,s:10,w:'400'});
 [[1.5,'stomach acid'],[2.5,'lemon'],[5,'coffee'],[7,'pure water'],[7.4,'blood'],[8.1,'seawater'],[11,'ammonia'],[12.5,'bleach']].forEach((r,i)=>{line(g,x(r[0]),y-4,x(r[0]),y,P.muted,1);tx(g,r[1],x(r[0]),y-8-(i%3)*11,{c:P.muted,s:9,w:'400'})});
 if(ph>=0&&ph<=14){g.fillStyle=P.text;g.beginPath();g.moveTo(x(ph),y+24);g.lineTo(x(ph)-7,y+36);g.lineTo(x(ph)+7,y+36);g.fill();line(g,x(ph),y-2,x(ph),y+24,P.text,2.5)}tx(g,tag,W/2,18,{c:P.text,s:14})};
const classify=ph=>Math.abs(ph-7)<.005?'neutral':ph<7?'acidic':'basic';
const all=(ph)=>{const h=Math.pow(10,-ph),oh=KW/h;return{ph,poh:14-ph,h,oh}};
const res=(r,extra,steps,title,cards)=>fin({text:'pH = '+G(r.ph,5),steps,info:[['pH',G(r.ph,5)+'  ('+classify(r.ph)+')'],['pOH',G(r.poh,5)],['[H⁺]',G(r.h,5)+' mol/L'],['[OH⁻]',G(r.oh,5)+' mol/L'],...extra],infoTitle:title||'All the values'},{cards:cards||[['pH',G(r.ph,4),0,1],['pOH',G(r.poh,4)],['[H⁺]',G(r.h,3)+' M'],['[OH⁻]',G(r.oh,3)+' M']],draw:cv=>scale(cv,r.ph,'pH = '+G(r.ph,4)+'  ('+classify(r.ph)+')')});
mkTool('ph-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['conv','Convert between pH, pOH, [H⁺] and [OH⁻]'],['strong','pH of a strong acid or strong base'],['weak','pH of a weak acid or weak base'],['buf','Buffer solution (Henderson-Hasselbalch)']]}],
 hint:'Values are for 25 °C, where Kw = 1.0 × 10⁻¹⁴. Concentrations are in mol/L; you can type 1e-5 for 0.00001.',
 fields:h=>{const md=h.md||'conv';
  if(md==='conv'){const k=h.kc||'h';return[sel('kc','What do you know?',[['h','The hydrogen ion concentration [H⁺]'],['ph','The pH'],['oh','The hydroxide ion concentration [OH⁻]'],['poh','The pOH']]),['v',{h:'[H⁺] (mol/L)',ph:'pH',oh:'[OH⁻] (mol/L)',poh:'pOH'}[k],{h:'e.g. 1e-3',ph:'e.g. 3',oh:'e.g. 1e-4',poh:'e.g. 4'}[k]]]}
  if(md==='strong'){const k=h.ks||'a';return[sel('ks','Is it an acid or a base?',[['a','Strong acid (HCl, HNO₃, H₂SO₄ …)'],['b','Strong base (NaOH, KOH, Ba(OH)₂ …)']]),['c','Concentration of the solution (mol/L)','e.g. 0.01'],['nn',k==='a'?'H⁺ ions released per formula unit':'OH⁻ ions released per formula unit','','sel',[['1','1 (HCl, HNO₃, NaOH, KOH)'],['2','2 (H₂SO₄ treated as fully ionised, Ca(OH)₂, Ba(OH)₂)'],['3','3 (Al(OH)₃)']]]]}
  if(md==='weak'){const k=h.kw||'a',pr=h.pr||(k==='a'?'acetic':'nh3');return[sel('kw','Is it an acid or a base?',[['a','Weak acid'],['b','Weak base']]),sel('pr',k==='a'?'Which acid?':'Which base?',k==='a'?ACIDS.map(x=>[x[0],x[1]]):BASES.map(x=>[x[0],x[1]])),...(pr==='c'?[['K',k==='a'?'Ka (or pKa)':'Kb (or pKb)','e.g. 1.8e-5'],['kt','The number above is','','sel',[['k',k==='a'?'Ka':'Kb'],['p',k==='a'?'pKa':'pKb']]]]:[]),['c','Concentration (mol/L)','e.g. 0.1']]}
  const k=h.kb||'ph',pr=h.pr2||'acetic';return[sel('kb','What do you want to find?',[['ph','The pH of the buffer'],['ratio','The ratio of base to acid needed for a target pH']]),sel('pr2','Weak acid in the buffer',ACIDS.map(x=>[x[0],x[1]])),...(pr==='c'?[['K','Ka (or pKa)','e.g. 1.8e-5'],['kt','The number above is','','sel',[['k','Ka'],['p','pKa']]]]:[]),...(k==='ph'?[['ca','Conjugate base A⁻ (concentration or moles)','e.g. 0.20'],['ha','Weak acid HA (same unit as above)','e.g. 0.10']]:[['tp','Target pH','e.g. 5.0']])]},
 run:(h,f)=>{const md=h.md||'conv';
  if(md==='conv'){const k=h.kc||'h',v=f.n('v');let ph;if(k==='h'){if(!(v>0))return '[H⁺] must be a positive number.';ph=-lg(v)}else if(k==='ph'){ph=v}else if(k==='oh'){if(!(v>0))return '[OH⁻] must be a positive number.';ph=14+lg(v)}else{ph=14-v}
   const r=all(ph),st={h:['pH definition: ⟦pH = −log₁₀[H⁺] = −log₁₀('+G(v,5)+') = '+G(ph,6)+'⟧'],ph:['Concentration from pH: ⟦[H⁺] = 10^(−pH) = 10^(−'+G(v,5)+') = '+G(r.h,6)+' mol/L⟧'],oh:['pOH definition: ⟦pOH = −log₁₀[OH⁻] = '+G(14-ph,6)+'⟧','Then ⟦pH = 14 − pOH = '+G(ph,6)+'⟧'],poh:['Then ⟦pH = 14 − pOH = 14 − '+G(v,5)+' = '+G(ph,6)+'⟧']}[k];st.push('Relationships at 25 °C: ⟦pH + pOH = 14⟧ and ⟦[H⁺] × [OH⁻] = 10⁻¹⁴⟧','pOH = '+G(r.poh,6)+', [H⁺] = '+G(r.h,6)+' mol/L, [OH⁻] = '+G(r.oh,6)+' mol/L');
   return res(r,[],st)}
  if(md==='strong'){const k=h.ks||'a',c=f.n('c'),n=+f.raw('nn');if(!(c>0))return 'The concentration must be a positive number.';const net=c*n;let r;
   if(k==='a'){const x=strongH(net);r=all(-lg(x))}else{const x=strongH(net);r=all(14+lg(x))}
   const st=[k==='a'?'A strong acid ionises completely, so ⟦[H⁺] = '+n+' × '+G(c,5)+' = '+G(net,6)+' mol/L⟧':'A strong base dissociates completely, so ⟦[OH⁻] = '+n+' × '+G(c,5)+' = '+G(net,6)+' mol/L⟧',k==='a'?'⟦pH = −log₁₀('+G(net,5)+') = '+G(r.ph,6)+'⟧':'⟦pOH = −log₁₀('+G(net,5)+') = '+G(r.poh,6)+'⟧, then ⟦pH = 14 − pOH = '+G(r.ph,6)+'⟧'];if(net<1e-6)st.push('The solution is so dilute that the water itself matters, so the exact calculation includes it. That is why very dilute acids never go above pH 7.');
   return res(r,[['Concentration of the '+(k==='a'?'acid':'base'),G(c,5)+' mol/L ('+n+' per formula unit)']],st)}
  if(md==='weak'){const k=h.kw||'a',pr=h.pr||(k==='a'?'acetic':'nh3'),K=Kof(h,f,'pr',k==='a'?ACIDS:BASES,k==='a'?'acetic':'nh3'),c=f.n('c');if(!(K>0))return 'The equilibrium constant must be a positive number.';if(!(c>0))return 'The concentration must be a positive number.';
   const x=solveH(c,K),A=c*K/(K+x),pK=-lg(K),r=k==='a'?all(-lg(x)):all(14+lg(x)),xx=(-K+Math.sqrt(K*K+4*K*c))/2,approx=Math.sqrt(K*c),pct=A/c*100;
   const sym=k==='a'?['Ka','HA','A⁻','H⁺']:['Kb','B','BH⁺','OH⁻'];
   const st=[k==='a'?'Weak acid ionisation: ⟦HA ⇌ H⁺ + A⁻⟧, ⟦Ka = [H⁺][A⁻] / [HA]⟧':'Weak base reaction: ⟦B + H₂O ⇌ BH⁺ + OH⁻⟧, ⟦Kb = [BH⁺][OH⁻] / [B]⟧','Let x = '+(k==='a'?'[H⁺]':'[OH⁻]')+'. Then ⟦'+sym[0]+' = x² / (c − x)⟧ with '+sym[0]+' = '+G(K,4)+' (p'+sym[0]+' = '+G(pK,4)+') and c = '+G(c,5),'Solve the quadratic exactly: ⟦x = (−K + √(K² + 4Kc)) / 2 = '+G(xx,6)+' mol/L⟧',k==='a'?'⟦pH = −log₁₀(x) = '+G(r.ph,6)+'⟧':'⟦pOH = −log₁₀(x) = '+G(r.poh,6)+'⟧ and ⟦pH = 14 − pOH = '+G(r.ph,6)+'⟧','Shortcut check: ⟦x ≈ √(K × c) = '+G(approx,5)+'⟧'+(pct<5?' (valid here: less than 5% ionised)':' (not valid here: more than 5% ionised, so use the exact answer)')];
   return res(r,[['Percent ionisation',G(pct,5)+'%'],['['+sym[2]+']',G(A,5)+' mol/L'],['['+(k==='a'?'HA':'B')+'] left',G(c-A,5)+' mol/L'],[sym[0]+' / p'+sym[0],G(K,4)+' / '+G(pK,4)]],st,'About this '+(k==='a'?'acid':'base'),[['pH',G(r.ph,4),0,1],['Ionised',G(pct,3)+'%'],[sym[0],G(K,3)],['['+sym[3]+']',G(x,3)+' M']])}
  const k=h.kb||'ph',K=Kof(h,f,'pr2',ACIDS,'acetic');if(!(K>0))return 'The equilibrium constant must be a positive number.';const pKa=-lg(K);
  if(k==='ph'){const ca=f.n('ca'),ha=f.n('ha');if(!(ca>0&&ha>0))return 'Both amounts must be positive numbers.';const ph=pKa+lg(ca/ha),r=all(ph);return res(r,[['pKa used',G(pKa,4)],['Ratio [A⁻] / [HA]',G(ca/ha,5)],['Effective buffer range',G(pKa-1,3)+' to '+G(pKa+1,3)],['In range?',Math.abs(ph-pKa)<=1?'Yes: it buffers well':'No: the ratio is far from 1, so the buffer is weak']],['Henderson-Hasselbalch equation: ⟦pH = pKa + log₁₀([A⁻] / [HA])⟧','pKa = −log₁₀('+G(K,4)+') = '+G(pKa,5),'Substitute: ⟦pH = '+G(pKa,5)+' + log₁₀('+G(ca,5)+' / '+G(ha,5)+') = '+G(ph,6)+'⟧'],'About this buffer')}
  const tp=f.n('tp'),ratio=Math.pow(10,tp-pKa),r=all(tp);return res(r,[['pKa used',G(pKa,4)],['Ratio [A⁻] : [HA]',G(ratio,5)+' : 1'],['Mix','1 part acid with '+G(ratio,5)+' parts conjugate base'],['Effective buffer range',G(pKa-1,3)+' to '+G(pKa+1,3)],['In range?',Math.abs(tp-pKa)<=1?'Yes':'No: choose an acid with a pKa closer to '+G(tp,3)]],['Rearrange the Henderson-Hasselbalch equation: ⟦[A⁻] / [HA] = 10^(pH − pKa)⟧','⟦[A⁻] / [HA] = 10^('+G(tp,5)+' − '+G(pKa,5)+') = '+G(ratio,6)+'⟧'],'About this buffer')}});
X.PH={KW,ACIDS,BASES,solveH,strongH,Kof,sel};
})();

/* ================= TITRATION CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,PH=X.PH,{G,D,cvs,tx,line,dot,fin,mkTool}=X,KW=1e-14,lg=Math.log10,sel=PH.sel;
const RS=['r','Moles of titrant that react with 1 mole of analyte','','sel',[['1','1 (for example HCl + NaOH)'],['2','2 (for example H₂SO₄ + 2 NaOH, or Na₂CO₃ + 2 HCl)'],['3','3'],['0.5','½ (for example NaOH titrated with H₂SO₄)']]];
/* mean titre: average of the largest group of readings within 0.10 mL of each other */
const titre=raw=>{const t=String(raw).split(/[\s,;]+/).filter(Boolean).map(x=>+x.replace('−','-'));if(!t.length||t.some(x=>!(x>0)))return null;t.sort((a,b)=>a-b);let best=[0,0];for(let i=0;i<t.length;i++)for(let j=i;j<t.length;j++)if(t[j]-t[i]<=0.1000001&&j-i>best[1]-best[0])best=[i,j];
 const used=t.slice(best[0],best[1]+1);if(t.length===1)return{v:t[0],note:'One titre was used as given.',all:t};if(used.length<2)return{v:t.reduce((a,b)=>a+b,0)/t.length,note:'No two readings agree within 0.10 mL, so the mean of all readings was used. Repeat the titration for a better result.',all:t};return{v:used.reduce((a,b)=>a+b,0)/used.length,note:used.length===t.length?'All readings agree within 0.10 mL, so the mean of all '+t.length+' was used.':'Concordant readings (within 0.10 mL) were averaged: '+used.map(x=>G(x,5)).join(', ')+'. Others were ignored.',all:t}};
const indicator=ph=>ph>7.6?'Phenolphthalein (changes at pH 8.2 to 10)':ph<6.4&&ph>4.6?'Methyl red (pH 4.4 to 6.2)':ph<=4.6?'Methyl orange (pH 3.1 to 4.4)':'Bromothymol blue (pH 6.0 to 7.6)';
mkTool('titration-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['conc','Find a concentration or volume from titration results'],['pur','Find the percent purity of a sample'],['curve','Draw a titration curve and find the equivalence point']]}],
 hint:'Volumes are in millilitres and concentrations in mol/L. For several titres, type them separated by commas and the mean of the concordant ones is used.',
 fields:h=>{const md=h.md||'conc';
  if(md==='conc'){const k=h.k_c||'Ca',all={Ca:['Ca','Concentration of the analyte (mol/L)','e.g. 0.10'],Va:['Va','Volume of the analyte (mL)','e.g. 25.0'],Ct:['Ct','Concentration of the titrant (mol/L)','e.g. 0.10'],Vt:['Vt','Titre: volume of titrant (mL), or several readings','e.g. 24.3, 24.4, 24.3','text']};return[sel('k_c','What do you want to find?',[['Ca','Analyte concentration (the unknown being titrated)'],['Ct','Titrant concentration (standardising a solution)'],['Va','Volume of analyte'],['Vt','Volume of titrant needed']]),...['Ca','Va','Ct','Vt'].filter(x=>x!==k).map(x=>all[x]),RS]}
  if(md==='pur')return[['m','Mass of the sample (g)','e.g. 1.250'],['sub','Formula of the substance being measured (or molar mass)','e.g. NaOH','text'],['Ct','Concentration of the titrant (mol/L)','e.g. 0.500'],['Vt','Titre (mL), or several readings','e.g. 29.8, 29.9','text'],RS,['al','Volume of the portion titrated (mL, optional)','e.g. 25.0','opt'],['tot','Total volume the sample was made up to (mL, optional)','e.g. 250','opt']];
  const k=h.kv||'sa',pr=h.prw||'acetic';return[sel('kv','What is being titrated?',[['sa','A strong acid with a strong base'],['sb','A strong base with a strong acid'],['wa','A weak acid with a strong base']]),['Ca','Concentration of the solution in the flask (mol/L)','e.g. 0.100'],['Va','Volume of the solution in the flask (mL)','e.g. 25.0'],['Ct','Concentration of the solution in the burette (mol/L)','e.g. 0.100'],...(k==='wa'?[sel('prw','Which weak acid?',PH.ACIDS.map(x=>[x[0],x[1]])),...(pr==='c'?[['K','Ka (or pKa)','e.g. 1.8e-5'],['kt','The number above is','','sel',[['k','Ka'],['p','pKa']]]]:[])]:[])]},
 run:(h,f)=>{const md=h.md||'conc',r=+(f.raw('r')||1);
  if(md==='conc'){const k=h.k_c||'Ca',v={};for(const x of['Ca','Va','Ct'])if(x!==k)v[x]=f.n(x);let tn=null;if(k!=='Vt'){tn=titre(f.raw('Vt'));if(!tn)return 'Enter the titre as a positive number, or several positive readings separated by commas.';v.Vt=tn.v}
   for(const x in v)if(!(v[x]>0))return 'Every value must be a positive number.';
   const st=['Moles of titrant used: ⟦n = C × V⟧. At the end point, ⟦Ct × Vt = r × Ca × Va⟧ where r = '+G(r,3)+' mol of titrant per mol of analyte'];if(tn)st.push(tn.note+' Titre used: '+G(tn.v,5)+' mL.');
   if(k==='Ca'){v.Ca=v.Ct*v.Vt/(r*v.Va);st.push('⟦Ca = Ct × Vt / (r × Va) = '+G(v.Ct,5)+' × '+G(v.Vt,5)+' / ('+G(r,3)+' × '+G(v.Va,5)+') = '+G(v.Ca,6)+' mol/L⟧')}else if(k==='Ct'){v.Ct=r*v.Ca*v.Va/v.Vt;st.push('⟦Ct = r × Ca × Va / Vt = '+G(r,3)+' × '+G(v.Ca,5)+' × '+G(v.Va,5)+' / '+G(v.Vt,5)+' = '+G(v.Ct,6)+' mol/L⟧')}else if(k==='Va'){v.Va=v.Ct*v.Vt/(r*v.Ca);st.push('⟦Va = Ct × Vt / (r × Ca) = '+G(v.Va,6)+' mL⟧')}else{v.Vt=r*v.Ca*v.Va/v.Ct;st.push('⟦Vt = r × Ca × Va / Ct = '+G(r,3)+' × '+G(v.Ca,5)+' × '+G(v.Va,5)+' / '+G(v.Ct,5)+' = '+G(v.Vt,6)+' mL⟧')}
   const nt=v.Ct*v.Vt/1000,na=nt/r;const text={Ca:'Analyte concentration = '+G(v.Ca,5)+' mol/L',Ct:'Titrant concentration = '+G(v.Ct,5)+' mol/L',Va:'Analyte volume = '+G(v.Va,5)+' mL',Vt:'Titrant volume = '+G(v.Vt,5)+' mL'}[k];
   return fin({text,steps:st,info:[['Moles of titrant used',G(nt,6)+' mol'],['Moles of analyte reacting',G(na,6)+' mol'],...(tn&&tn.all.length>1?[['Readings',tn.all.map(x=>G(x,5)).join(', ')+' mL  →  mean '+G(tn.v,5)+' mL']]:[])],infoTitle:'More about this titration'},{cards:[['Analyte conc.',G(v.Ca,5)+' M',0,k==='Ca'],['Titrant conc.',G(v.Ct,5)+' M',0,k==='Ct'],['Analyte volume',G(v.Va,5)+' mL',0,k==='Va'],['Titre',G(v.Vt,5)+' mL',0,k==='Vt']]})}
  if(md==='pur'){const m=f.n('m'),mo=C.molar(f.raw('sub')),Ct=f.n('Ct'),tn=titre(f.raw('Vt'));if(mo.err)return mo.err;if(!tn)return 'Enter the titre as a positive number, or several positive readings separated by commas.';if(!(m>0&&Ct>0))return 'The mass and concentration must be positive numbers.';const al=f.raw('al')===''?null:f.n('al'),tot=f.raw('tot')===''?null:f.n('tot');if((al===null)!==(tot===null))return 'Fill in both the portion titrated and the total volume, or leave both empty.';if(al!==null&&!(al>0&&tot>=al))return 'The total volume must be at least as large as the portion titrated.';
   const sc=al===null?1:tot/al,nt=Ct*tn.v/1000,na=nt/r,mass=na*mo.M*sc,pur=mass/m*100;const st=[tn.note+' Titre used: '+G(tn.v,5)+' mL.','Moles of titrant: ⟦n = C × V = '+G(Ct,5)+' × '+G(tn.v/1000,6)+' = '+G(nt,6)+' mol⟧','Moles of analyte: ⟦'+G(nt,6)+' / '+G(r,3)+' = '+G(na,6)+' mol⟧'];if(sc!==1)st.push('Only '+G(al,5)+' mL of the '+G(tot,5)+' mL was titrated, so scale up by ⟦'+G(tot,5)+' / '+G(al,5)+' = '+G(sc,5)+'⟧: '+G(na*sc,6)+' mol in the whole sample');
   st.push('Mass of analyte: ⟦m = n × M = '+G(na*sc,6)+' × '+G(mo.M,6)+' = '+G(mass,6)+' g⟧','Purity: ⟦% = mass found / mass of sample × 100 = '+G(mass,6)+' / '+G(m,5)+' × 100 = '+G(pur,5)+'%⟧');
   return fin({text:'Purity = '+G(pur,5)+'%',steps:st,check:pur>100.5?['The purity is above 100%. Check the sample mass, the ratio and the titre; the sample may also be damp or the titrant too concentrated.']:undefined,info:[['Mass of analyte found',G(mass,6)+' g'],['Mass of sample',G(m,5)+' g'],['Impurities',G(Math.max(0,m-mass),5)+' g ('+G(Math.max(0,100-pur),5)+'%)'],['Molar mass used',G(mo.M,6)+' g/mol']],infoTitle:'More about this sample'},{cards:[['Purity',G(pur,5)+'%',0,1],['Analyte found',G(mass,5)+' g'],['Titre',G(tn.v,5)+' mL']]})}
  const k=h.kv||'sa',Ca=f.n('Ca'),Va=f.n('Va'),Ct=f.n('Ct');if(!(Ca>0&&Va>0&&Ct>0))return 'All three values must be positive numbers.';let K=null;if(k==='wa'){K=PH.Kof(h,f,'prw',PH.ACIDS,'acetic');if(!(K>0))return 'The acid constant must be a positive number.'}
  const na=Ca*Va,Ve=na/Ct,pH=Vt=>{const nt=Ct*Vt,V=Va+Vt;if(k==='sa'){const net=(na-nt)/V;return -lg((net+Math.sqrt(net*net+4*KW))/2)}if(k==='sb'){const net=(na-nt)/V,oh=(net+Math.sqrt(net*net+4*KW))/2;return 14+lg(oh)}return -lg(PH.solveH(na/V,K,nt/V))};
  const p0=pH(0),pe=pH(Ve),ph2=k==='wa'?pH(Ve/2):null,p110=pH(1.1*Ve),p90=pH(.9*Ve),pK=k==='wa'?-lg(K):null;
  const st=['At the equivalence point the moles of titrant equal the moles of analyte: ⟦Ve = Ca × Va / Ct = '+G(Ca,5)+' × '+G(Va,5)+' / '+G(Ct,5)+' = '+G(Ve,6)+' mL⟧','pH at the start (no titrant added): ⟦'+G(p0,5)+'⟧',k==='wa'?'At half the equivalence volume the acid and its salt are in equal amounts, so ⟦pH = pKa = '+G(ph2,5)+'⟧':'Just before the equivalence point (90% of Ve) the pH is '+G(p90,4)+' and just after (110%) it is '+G(p110,4)+', so it changes steeply.','At the equivalence point the pH is ⟦'+G(pe,5)+'⟧'+(k==='wa'?' (above 7, because the conjugate base of the weak acid makes the solution basic)':' (exactly 7 for a strong acid with a strong base)'),'Each point on the curve comes from a charge balance that includes the water equilibrium, so it is valid throughout, including very near the equivalence point.'];
  const ind=indicator(pe);return fin({text:'Equivalence volume = '+G(Ve,5)+' mL (pH '+G(pe,4)+')',steps:st,info:[['Equivalence volume',G(Ve,6)+' mL'],['pH at the start',G(p0,5)],...(k==='wa'?[['pH at half-equivalence (= pKa)',G(ph2,5)]]:[]),['pH at the equivalence point',G(pe,5)],['pH after 10% excess titrant',G(p110,5)],['Suitable indicator',ind+(k!=='wa'?'. For a strong acid with a strong base, methyl orange and phenolphthalein also work because the jump is so large.':'')]],infoTitle:'Key points on the curve'},{cards:[['Equivalence',G(Ve,5)+' mL',0,1],['pH at start',G(p0,4)],['pH at equivalence',G(pe,4)]],draw:cv=>{const pts=[{x:Ve,y:pe,t:'equivalence: pH '+G(pe,3)}];if(k==='wa')pts.push({x:Ve/2,y:ph2,t:'pH = pKa'});X.plot(cv,[{f:x=>x<0?NaN:pH(x)}],pts,X.domain([0,2*Ve,Ve]))}})}});
})();

/* ================= EMPIRICAL FORMULA CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,{G,D,fin,mkTool,table}=X;
const lines=(raw)=>{const out=[],seen={};for(const ln of String(raw).split(/\n+/).map(s=>s.trim()).filter(Boolean)){const e=ln.match(/[A-Z][a-z]?/),n=ln.match(/-?\d*\.?\d+(?:e-?\d+)?/i);if(!e||!n)return{err:'Each line needs an element symbol and a number, like C 40.0.'};if(!(e[0] in C.MASS))return{err:'"'+e[0]+'" is not a known element symbol.'};const v=parseFloat(n[0]);if(!(v>0))return{err:'Each amount must be a positive number.'};if(seen[e[0]]!==undefined)out[seen[e[0]]].v+=v;else{seen[e[0]]=out.length;out.push({el:e[0],v})}}return{list:out}};
/* turn masses into the simplest whole-number ratio */
const ratio=list=>{const rows=list.map(x=>({...x,n:x.v/C.MASS[x.el]})),mn=Math.min(...rows.map(r=>r.n));rows.forEach(r=>r.r=r.n/mn);let K=0;for(let k=1;k<=12&&!K;k++)if(rows.every(r=>Math.abs(r.r*k-Math.round(r.r*k))<=0.1&&Math.round(r.r*k)>=1))K=k;const approx=!K;if(!K)K=1;rows.forEach(r=>{r.w=Math.max(1,Math.round(r.r*K))});const counts={};rows.forEach(r=>counts[r.el]=r.w);return{rows,K,counts,approx}};
const fstr=counts=>Object.keys(counts).map(e=>e+(counts[e]>1?counts[e]:'')).join('');
const fmass=counts=>Object.keys(counts).reduce((s,e)=>s+counts[e]*C.MASS[e],0);
C.ratio=ratio;C.fstr=fstr;C.fmass=fmass;C.lines=lines;
mkTool('empirical-formula-calculator',{cols:2,heads:[{id:'md',label:'What data do you have?',opts:[['el','Percentages or masses of each element'],['comb','Combustion analysis (masses of CO₂ and H₂O)']]}],
 hint:'',
 fields:h=>(h.md||'el')==='el'?[['e','One element per line: symbol and percentage (or mass in grams)','C 40.0\nH 6.7\nO 53.3','area'],['M','Molar mass in g/mol (optional, to also get the molecular formula)','e.g. 180','opt']]:[['m','Mass of the sample burned (g)','e.g. 0.500'],['co2','Mass of carbon dioxide produced (g)','e.g. 0.733'],['h2o','Mass of water produced (g)','e.g. 0.300'],['M','Molar mass in g/mol (optional)','e.g. 60','opt']],
 run:(h,f)=>{const md=h.md||'el';let list,st=[],note=[];
  if(md==='el'){const p=lines(f.raw('e'));if(p.err)return p.err;list=p.list;if(list.length<2)return 'Enter at least two elements, one per line.';const sum=list.reduce((s,x)=>s+x.v,0);st.push('Percentages and masses both work, because only the ratio between elements matters. Treat each number as grams.');if(sum>90&&sum<110&&Math.abs(sum-100)>0.5)note.push('The numbers add up to '+G(sum,5)+', not 100, so check them if they are percentages.');else if(sum<=90&&sum>10&&list.length<4)note.push('The numbers add up to '+G(sum,5)+'. If they are percentages, another element (often oxygen) may be missing: subtract the total from 100 to find it.')}
  else{const m=f.n('m'),co2=f.n('co2'),h2o=f.n('h2o');if(!(m>0&&co2>=0&&h2o>=0))return 'The sample mass must be positive and the product masses cannot be negative.';const mc=co2*C.MASS.C/(C.MASS.C+2*C.MASS.O),mh=h2o*2*C.MASS.H/(2*C.MASS.H+C.MASS.O),mo=m-mc-mh;if(mo<-0.01*m)return 'The carbon and hydrogen found ('+G(mc+mh,5)+' g) are more than the sample mass ('+G(m,5)+' g). Check the masses.';
   st.push('Carbon from CO₂: ⟦m(C) = '+G(co2,5)+' × 12.011 / 44.009 = '+G(mc,5)+' g⟧','Hydrogen from H₂O: ⟦m(H) = '+G(h2o,5)+' × 2.016 / 18.015 = '+G(mh,5)+' g⟧');list=[{el:'C',v:mc},{el:'H',v:mh}];if(mo>0.005*m){list.push({el:'O',v:mo});st.push('Oxygen by difference (the rest of the sample): ⟦m(O) = '+G(m,5)+' − '+G(mc,5)+' − '+G(mh,5)+' = '+G(mo,5)+' g⟧')}else st.push('Nothing is left over, so the compound contains only carbon and hydrogen.');if(!(mc>0&&mh>0))return 'Both CO₂ and H₂O masses must be above zero to find a carbon-hydrogen formula.'}
  const q=ratio(list),ef=fstr(q.counts),Mef=fmass(q.counts);
  st.push('Moles of each element: ⟦n = mass / atomic mass⟧',...q.rows.map(r=>'⟦n('+r.el+') = '+G(r.v,5)+' / '+G(C.MASS[r.el],5)+' = '+G(r.n,5)+' mol⟧'),'Divide by the smallest number of moles ('+G(Math.min(...q.rows.map(r=>r.n)),5)+') to get the ratio: '+q.rows.map(r=>r.el+' '+G(r.r,4)).join(', '));
  if(q.K>1)st.push('These are not all whole numbers, so multiply every ratio by '+q.K+' to get whole numbers.');if(q.approx)note.push('The ratios are not close to whole numbers, so they were rounded. Check your data.');
  st.push('Whole-number ratio gives the empirical formula: ⟦'+C.disp(ef)+'⟧ (formula mass '+G(Mef,5)+' g/mol)');
  const T=table(['Element','Mass or %','Moles','Ratio','× '+q.K+' = whole'],q.rows.map(r=>[r.el,G(r.v,5),G(r.n,5),G(r.r,4),String(r.w)]),{foot:['Formula',C.disp(ef),'','','']});
  const info=[['Empirical formula',C.disp(ef)],['Empirical formula mass',G(Mef,5)+' g/mol'],...note.map(n=>['Note',n])];
  if(f.raw('M')!==''){const Mm=f.n('M');if(!(Mm>0))return 'The molar mass must be positive.';const n=Mm/Mef,nr=Math.round(n);if(nr<1||Math.abs(n-nr)/nr>0.05)info.push(['Molecular formula','The molar mass '+G(Mm,5)+' is '+G(n,4)+' times the empirical formula mass, which is not a whole number. Check the molar mass.']);else{const mc={};for(const e in q.counts)mc[e]=q.counts[e]*nr;info.push(['Molecular formula',C.disp(fstr(mc))+'  (empirical formula × '+nr+')']);st.push('Molar mass '+G(Mm,5)+' ÷ '+G(Mef,5)+' = '+G(n,4)+' ≈ '+nr+', so the molecular formula is ⟦'+C.disp(fstr(mc))+'⟧')}}
  return fin({text:'Empirical formula = '+C.disp(ef),steps:st,info,infoTitle:'About this formula'},{cards:[['Empirical formula',C.disp(ef),0,1],['Formula mass',G(Mef,5)+' g/mol']],tbl:T})}});
})();

/* ================= MOLECULAR FORMULA CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,{G,D,fin,mkTool,table}=X,sel=(id,l,op)=>[id,l,'','selh',op];
mkTool('molecular-formula-calculator',{cols:2,heads:[{id:'md',label:'What do you know about the compound?',opts:[['ef','Its empirical formula'],['pct','Its percentage composition']]}],hint:'',
 fields:h=>{const md=h.md||'ef',mk=h.mk||'M';return[...(md==='ef'?[['ef','Empirical formula','e.g. CH2O','text']]:[['e','One element per line: symbol and percentage (or mass)','C 40.0\nH 6.7\nO 53.3','area']]),sel('mk','The molar mass is given as',[['M','A molar mass (g/mol)'],['vd','A vapour density (relative to hydrogen)'],['rho','A gas density at STP (g/L)']]),['mv',mk==='M'?'Molar mass (g/mol)':mk==='vd'?'Vapour density':'Density at 0 °C and 1 atm (g/L)',mk==='M'?'e.g. 180':mk==='vd'?'e.g. 30':'e.g. 2.68']]},
 run:(h,f)=>{const md=h.md||'ef',mk=h.mk||'M',v=f.n('mv');if(!(v>0))return 'The value must be a positive number.';const Mm=mk==='M'?v:mk==='vd'?v*2.016:v*22.414;let counts,st=[],Mef;
  if(md==='ef'){const p=C.parse(f.raw('ef'));if(p.err)return p.err;counts=p.counts;Mef=p.mass;st.push('Empirical formula '+C.disp(f.raw('ef'))+' has a formula mass of ⟦'+G(Mef,6)+' g/mol⟧')}
  else{const p=C.lines(f.raw('e'));if(p.err)return p.err;if(p.list.length<2)return 'Enter at least two elements, one per line.';const q=C.ratio(p.list);counts=q.counts;Mef=C.fmass(counts);st.push('Empirical formula from the composition: ⟦'+C.disp(C.fstr(counts))+'⟧ (formula mass '+G(Mef,6)+' g/mol)')}
  if(mk==='vd')st.push('Molar mass from vapour density: ⟦M = vapour density × 2.016 = '+G(v,5)+' × 2.016 = '+G(Mm,6)+' g/mol⟧');if(mk==='rho')st.push('Molar mass from gas density at STP: ⟦M = ρ × 22.414 = '+G(v,5)+' × 22.414 = '+G(Mm,6)+' g/mol⟧');
  const n=Mm/Mef,nr=Math.round(n),ok=nr>=1&&Math.abs(n-nr)/nr<=0.05;st.push('Find how many empirical units are in one molecule: ⟦n = M / M(empirical) = '+G(Mm,6)+' / '+G(Mef,6)+' = '+G(n,5)+'⟧');
  if(!ok)return 'The molar mass ('+G(Mm,5)+' g/mol) is '+G(n,4)+' times the empirical formula mass ('+G(Mef,5)+' g/mol). That is not close to a whole number, so one of the values is probably wrong.';
  const mc={};for(const e in counts)mc[e]=counts[e]*nr;const mf=C.fstr(mc),Mn=C.fmass(mc);st.push('Round to a whole number, n = '+nr+', and multiply every subscript by '+nr+': ⟦'+C.disp(mf)+'⟧','Check: molar mass of '+C.disp(mf)+' = '+G(Mn,6)+' g/mol, which matches '+G(Mm,5)+' g/mol.');
  const T=table(['Element','In empirical','× '+nr,'In molecule'],Object.keys(counts).map(e=>[e,String(counts[e]),String(nr),String(mc[e])]),{foot:['Formula',C.disp(C.fstr(counts)),'',C.disp(mf)]});
  return fin({text:'Molecular formula = '+C.disp(mf),steps:st,info:[['Empirical formula',C.disp(C.fstr(counts))+' (mass '+G(Mef,5)+')'],['Molecular formula',C.disp(mf)+' (mass '+G(Mn,6)+')'],['Multiplier n',String(nr)],['Given molar mass',G(Mm,6)+' g/mol'],...(nr===1?[['Note','The molecular formula is the same as the empirical formula.']]:[])],infoTitle:'About this compound'},{cards:[['Molecular formula',C.disp(mf),0,1],['Empirical',C.disp(C.fstr(counts))],['n',String(nr)],['Molar mass',G(Mn,5)+' g/mol']],tbl:T})}});
})();

/* ================= LIMITING REAGENT CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,{G,D,fin,bars,mkTool,table}=X;
const VM=[['22.414','0 °C and 1 atm (22.414 L/mol)'],['22.4','0 °C and 1 atm, rounded (22.4 L/mol)'],['24.465','25 °C and 1 atm (24.465 L/mol)'],['24','Room conditions, rounded (24 L/mol)']];
const UM={g:'g',gram:'g',grams:'g',kg:'kg',mg:'mg',mol:'mol',mole:'mol',moles:'mol',l:'L',litre:'L',litres:'L',liter:'L',liters:'L',ml:'mL'};
C.UMAP=UM;
mkTool('limiting-reagent-calculator',{cols:1,heads:[],hint:'Reactants you leave out are assumed to be in plentiful supply (for example oxygen from the air). Units: g, kg, mg, mol, L or mL of gas.',
 fields:h=>[['eq','Chemical equation','2H2(g) + O2(g) -> 2H2O(l)','text'],['rs','Amount of each reactant, one per line: formula, amount and unit','H2 4 g\nO2 20 g','area'],['vm','Molar volume of gases','','sel',VM]],
 run:(h,f)=>{const e=C.parseEq(f.raw('eq'));if(e.err)return e.err;const vm=+f.raw('vm'),given=[];
  for(const ln of f.raw('rs').split(/\n+/).map(s=>s.trim()).filter(Boolean)){const t=ln.split(/\s+/),fm=t[0],num=M.qIn((t[1]||'').replace(/−/g,'-'));if(!num)return 'Each line needs a formula and an amount, like H2 4 g.';const v=num.val();if(!(v>0))return 'Amounts must be positive numbers.';const un=t[2]?UM[t[2].toLowerCase().replace(/\.$/,'')]:'g';if(!un)return 'I do not know the unit "'+t[2]+'". Use g, kg, mg, mol, L or mL.';
   const sp=e.L.find(x=>C.key(x.f)===C.key(fm))||e.L.find(x=>{const p=C.parse(fm);return !p.err&&JSON.stringify(Object.entries(x.counts).sort())===JSON.stringify(Object.entries(p.counts).sort())});if(!sp)return '"'+fm+'" is not a reactant in the equation. The reactants are: '+e.L.map(x=>C.disp(x.f)).join(', ')+'.';if(given.some(g=>g.sp===sp))return C.disp(sp.f)+' is listed twice. Give each reactant once.';given.push({sp,v,un,n:C.toMol(v,un,sp.mass,vm)})}
  if(!given.length)return null;given.forEach(g=>g.r=g.n/g.sp.co);const rl=Math.min(...given.map(g=>g.r)),lim=given.filter(g=>Math.abs(g.r-rl)<=1e-9*Math.max(1,rl)),tie=lim.length===given.length&&given.length>1,beq=C.eqText(e),notGiven=e.L.filter(x=>!given.some(g=>g.sp===x));
  const st=[(e.auto?'The equation was balanced for you: ':'Balanced equation: ')+beq,'Convert each amount to moles, then divide by its coefficient. The reactant with the smallest result runs out first.',...given.map(g=>'⟦n('+C.disp(g.sp.f)+') = '+(g.un==='mol'?G(g.v,5)+' mol':G(g.n,6)+' mol')+'⟧, ⟦n / coefficient = '+G(g.n,5)+' / '+g.sp.co+' = '+G(g.r,6)+'⟧'),tie?'All the ratios are equal, so the reactants are in exactly the right proportions and none is in excess.':'The smallest value is '+G(rl,6)+', so the limiting reagent is '+lim.map(g=>C.disp(g.sp.f)).join(' and ')+'.'];
  if(notGiven.length)st.push('Not listed (assumed in excess): '+notGiven.map(x=>C.disp(x.f)).join(', '));
  const prod=e.R.map(p=>({p,n:rl*p.co,m:rl*p.co*p.mass,V:rl*p.co*vm}));prod.forEach(x=>st.push('Theoretical yield of '+C.disp(x.p.f)+': ⟦n = '+G(rl,5)+' × '+x.p.co+' = '+G(x.n,6)+' mol⟧, mass ⟦'+G(x.m,6)+' g⟧'));
  const rows=given.map(g=>{const used=rl*g.sp.co,left=g.n-used,isL=lim.includes(g)&&!tie;return[C.disp(g.sp.f),G(g.v,5)+' '+g.un,G(g.n,5),String(g.sp.co),G(g.r,5),isL?'LIMITING':tie?'exact':'excess',isL||tie?'0':G(left*g.sp.mass,5)+' g ('+G(left,4)+' mol)']});
  const hasG=e.R.some(x=>x.st==='g');const T=table(['Reactant','Given','Moles','Coeff.','Moles ÷ coeff.','Status','Left over'],rows,{hl:i=>lim.includes(given[i])&&!tie})+table(['Product','Coeff.','Theoretical moles','Theoretical mass (g)',hasG?'Gas volume (L)':'Volume if gas (L)'],prod.map(x=>[C.disp(x.p.f)+(x.p.st?'('+x.p.st+')':''),String(x.p.co),G(x.n,6),G(x.m,6),hasG?(x.p.st==='g'?G(x.V,6):'—'):G(x.V,6)]));
  const exc=given.filter(g=>!lim.includes(g));const name=tie?'None (exact proportions)':lim.map(g=>C.disp(g.sp.f)).join(' and ');
  return fin({text:'Limiting reagent: '+name,steps:st,info:[['Limiting reagent',name],['Theoretical yield',prod.map(x=>C.disp(x.p.f)+': '+G(x.m,6)+' g ('+G(x.n,5)+' mol)').join('; ')],...exc.map(g=>['Excess '+C.disp(g.sp.f)+' left over',G((g.n-rl*g.sp.co)*g.sp.mass,5)+' g ('+G((g.n-rl*g.sp.co)/g.n*100,4)+'% of what you started with)'])],infoTitle:'More about this reaction'},{cards:[['Limiting reagent',name,0,1],['Theoretical yield',G(prod[0].m,5)+' g of '+C.disp(prod[0].p.f)],...(exc.length?[['Excess left',G((exc[0].n-rl*exc[0].sp.co)*exc[0].sp.mass,4)+' g '+C.disp(exc[0].sp.f)]]:[])],tbl:T,draw:given.length>1?cv=>bars(cv,{l:given.map(g=>C.disp(g.sp.f)),v:given.map(g=>g.r),hl:i=>lim.includes(given[i]),title:'Moles ÷ coefficient (the smallest is limiting; orange)',ratio:.55,fmt:y=>G(y,3)}):undefined})}});
})();

/* ================= PERCENTAGE YIELD CALCULATOR ================= */
(()=>{const X=TX.X,C=TX.C,{G,D,cvs,tx,line,fin,mkTool}=X,sel=(id,l,op)=>[id,l,'','selh',op];
const VM=[['22.414','0 °C and 1 atm (22.414 L/mol)'],['22.4','0 °C and 1 atm, rounded (22.4 L/mol)'],['24.465','25 °C and 1 atm (24.465 L/mol)'],['24','Room conditions, rounded (24 L/mol)']];
const meter=(cv,act,th,pct,u)=>{const{g,W,H,P}=cvs(cv,.42),L=16,w=W-2*L,fillw=Math.min(1,pct/100)*w;tx(g,'Actual yield compared with the theoretical yield',W/2,22,{c:P.text,s:12});g.fillStyle=P.line;g.fillRect(L,36,w,38);g.fillStyle=pct>100?P.red:P.accent;g.fillRect(L,36,fillw,38);g.strokeStyle=P.text;g.lineWidth=1.5;g.strokeRect(L,36,w,38);
 tx(g,G(pct,4)+'%',L+Math.max(34,fillw/2),61,{c:'#000',s:16});tx(g,'actual '+G(act,4)+' '+u,L,98,{c:P.text,s:12,a:'left'});tx(g,'theoretical '+G(th,4)+' '+u,W-L,98,{c:P.text,s:12,a:'right'})};
mkTool('percentage-yield-calculator',{cols:2,heads:[{id:'md',label:'What do you want to do?',opts:[['simple','Calculate from the actual and theoretical yield'],['eq','Calculate from a reaction equation and a reactant amount']]}],
 hint:'',
 fields:h=>{const md=h.md||'simple';if(md==='simple'){const k=h.ky||'pct';return[sel('ky','What do you want to find?',[['pct','The percentage yield'],['act','The actual yield'],['th','The theoretical yield']]),...(k!=='act'?[['a','Actual yield (what you collected)','e.g. 8.5']]:[]),...(k!=='th'?[['t','Theoretical yield (the maximum possible)','e.g. 10']]:[]),...(k!=='pct'?[['p','Percentage yield (%)','e.g. 85']]:[])]}
  return[['eq','Chemical equation','2Mg + O2 -> 2MgO','text'],['sp','The reactant you know the amount of (the limiting reactant)','e.g. Mg','text'],['a','Amount of that reactant','e.g. 2.43'],['au','Unit','','sel',C.UNITS],['pp','The product you collected','e.g. MgO','text'],['ay','Actual yield of the product','e.g. 3.0'],['ayu','Unit of the actual yield','','sel',C.UNITS],['vm','Molar volume of gases','','sel',VM]]},
 run:(h,f)=>{const md=h.md||'simple';
  if(md==='simple'){const k=h.ky||'pct';let a=f.has('a')?f.n('a'):null,t=f.has('t')?f.n('t'):null,p=f.has('p')?f.n('p'):null;for(const x of[a,t,p])if(x!==null&&!(x>0))return 'Every value must be a positive number.';let st=['Percentage yield: ⟦% yield = actual yield / theoretical yield × 100⟧'];
   if(k==='pct'){p=a/t*100;st.push('Substitute: ⟦% yield = '+G(a,6)+' / '+G(t,6)+' × 100 = '+G(p,6)+'%⟧')}else if(k==='act'){a=p/100*t;st.push('Rearrange: ⟦actual = % yield / 100 × theoretical = '+G(p,5)+' / 100 × '+G(t,6)+' = '+G(a,6)+'⟧')}else{t=a/(p/100);st.push('Rearrange: ⟦theoretical = actual / (% yield / 100) = '+G(a,6)+' / '+G(p/100,6)+' = '+G(t,6)+'⟧')}
   return fin({text:k==='pct'?'Percentage yield = '+G(p,5)+'%':k==='act'?'Actual yield = '+G(a,6):'Theoretical yield = '+G(t,6),steps:st,check:p>100.0001?['A percentage yield above 100% is not possible for a pure, dry product. Check the values: the product may be wet or contaminated.']:undefined,info:[['Percentage yield',G(p,6)+'%'],['Actual yield',G(a,6)],['Theoretical yield',G(t,6)],['Lost',G(Math.max(0,t-a),6)+' ('+G(Math.max(0,100-p),5)+'%)'],['Note','Use the same unit for the actual and theoretical yield.']],infoTitle:'More about this yield'},{cards:[['% yield',G(p,5)+'%',0,k==='pct'],['Actual',G(a,5),0,k==='act'],['Theoretical',G(t,5),0,k==='th']],draw:cv=>meter(cv,a,t,p,'')})}
  const e=C.parseEq(f.raw('eq'));if(e.err)return e.err;const vm=+f.raw('vm'),{all,ref}=C.findSp(e,f.raw('sp')),pr=C.findSp(e,f.raw('pp')).ref;if(!ref||ref.role!=='Reactant')return 'I cannot find "'+f.raw('sp')+'" among the reactants. The reactants are: '+e.L.map(x=>C.disp(x.f)).join(', ')+'.';if(!pr||pr.role!=='Product')return 'I cannot find "'+f.raw('pp')+'" among the products. The products are: '+e.R.map(x=>C.disp(x.f)).join(', ')+'.';
  const a=f.n('a'),ay=f.n('ay');if(!(a>0&&ay>0))return 'The amounts must be positive numbers.';const nr=C.toMol(a,f.raw('au'),ref.mass,vm),thn=nr*pr.co/ref.co,thm=thn*pr.mass,an=C.toMol(ay,f.raw('ayu'),pr.mass,vm),am=an*pr.mass,pct=an/thn*100;
  const st=[(e.auto?'The equation was balanced for you: ':'Balanced equation: ')+C.eqText(e),'Moles of '+C.disp(ref.f)+': ⟦n = '+G(nr,6)+' mol⟧','Theoretical moles of '+C.disp(pr.f)+': ⟦'+G(nr,6)+' × '+pr.co+' / '+ref.co+' = '+G(thn,6)+' mol⟧','Theoretical yield: ⟦'+G(thn,6)+' × '+G(pr.mass,6)+' = '+G(thm,6)+' g⟧','Actual yield: ⟦'+G(am,6)+' g⟧ ('+G(an,6)+' mol)','Percentage yield: ⟦actual / theoretical × 100 = '+G(am,6)+' / '+G(thm,6)+' × 100 = '+G(pct,6)+'%⟧'];
  return fin({text:'Percentage yield = '+G(pct,5)+'%',steps:st,check:pct>100.0001?['A percentage yield above 100% is not possible for a pure, dry product. Check the values: the product may be wet or contaminated, or the reactant may not be the limiting one.']:['This assumes '+C.disp(ref.f)+' is the limiting reactant. If another reactant runs out first, use the Limiting Reagent calculator.'],info:[['Theoretical yield',G(thm,6)+' g  ('+G(thn,6)+' mol)'],['Actual yield',G(am,6)+' g  ('+G(an,6)+' mol)'],['Percentage yield',G(pct,6)+'%'],['Product not obtained',G(Math.max(0,thm-am),6)+' g']],infoTitle:'More about this yield'},{cards:[['% yield',G(pct,5)+'%',0,1],['Actual',G(am,5)+' g'],['Theoretical',G(thm,5)+' g']],draw:cv=>meter(cv,am,thm,pct,'g')})}});
})();

/*EXT-END*/
/*END-NEW*/
initChrome();pwaInit();initHome();initTool();

