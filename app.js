'use strict';
const presets=[
{id:'0x01',name:'Digital Nostalgia',cat:'digital',kind:'Classic digital',desc:'Rich blues, warm skin tones and gentle detail evoke the character of early digital photography. A subtle contrast curve adds depth without making the image feel overly processed.',uses:['Street photography','Everyday moments','Sunny travel'],colors:['#49352e','#b48c65','#648449','#3979b5','#dfd6c4']},
{id:'0x02',name:'Modern Signature',cat:'digital',kind:'Modern digital',desc:'Refined colors, clean blacks and controlled highlights, with crisp detail and reserved saturation. A polished look for scenes where color should complement the subject rather than dominate it.',uses:['Urban architecture','Documentary','Environmental portraits'],colors:['#242829','#7b826b','#526c80','#b78f78','#e2ded5']},
{id:'0x03',name:'Golden Days',cat:'analog',kind:'Warm color',desc:'Warm golden highlights, inviting skin tones and a touch of grain create a sun-kissed, nostalgic feel. A natural fit for photographs that preserve the warmth of a memory.',uses:['Family','Golden hour','Summer travel'],colors:['#493b2b','#a77742','#d5ac59','#8e9561','#c2c5b3']},
{id:'0x04',name:'Faded Memories',cat:'analog',kind:'Vintage color',desc:'Soft contrast, lifted blacks, gentle grain and subdued colors suggest a photograph rediscovered in an old album. Particularly effective when the scene has a timeless quality.',uses:['Retro street','Quiet interiors','Personal memories'],colors:['#62594c','#ae8d75','#d4bc96','#929781','#b6c1c0']},
{id:'0x05',name:'Quiet Documentary',cat:'color',kind:'Editorial color',desc:'Muted saturation, deeper shadows and restrained blues and greens bring attention to composition and story. A grounded, understated look for scenes that speak for themselves.',uses:['Street photography','Photo essays','Urban life'],colors:['#30383b','#647e89','#898b70','#ac8266','#d1c9b6']},
{id:'0x06',name:'True to Life',cat:'color',kind:'Natural color',desc:'Balanced contrast and realistic color with subtle tonal refinement. Skin tones remain natural, making it a versatile choice when an authentic representation matters.',uses:['Portraits','Family','Events'],colors:['#323c42','#638aa6','#69865d','#c99b82','#e2ddd2']},
{id:'0x07',name:'Everyday Color',cat:'color',kind:'Standard color',desc:'Clean, natural color with a modest boost in saturation and contrast. A dependable everyday starting point for many lighting conditions and subjects.',uses:['Travel','Sports','Wildlife'],colors:['#293c50','#4986b7','#6b974d','#d5a178','#e7e2d8']},
{id:'0x08',name:'Silver Narrative',cat:'monochrome',kind:'Fine-grain monochrome',desc:'Rich monochrome with deep blacks, detailed midtones and fine grain. Emphasizes shape, texture, gesture and the relationship between light and shadow.',uses:['Black & white street','Architecture','Portraits'],colors:['#171717','#454545','#808080','#bcbcbc','#ededed']},
{id:'0x09',name:'Chroma Peak',cat:'color',kind:'Vivid color',desc:'Dramatic contrast, vivid greens and strong blues create an expressive color palette. Best when nature, landscape or bold color is the principal subject.',uses:['Landscapes','Wildlife','Colorful scenery'],colors:['#222e50','#215aab','#478a32','#d99c29','#c94d36']},
{id:'0x0A',name:'Pastel Keepsake',cat:'analog',kind:'Soft portrait color',desc:'Soft, organic colors with luminous skin tones, creamy highlights, subdued greens and delicate film grain. A gentle, nostalgic look for capturing human moments with warmth and authenticity.',uses:['Portraits','Weddings','Family & senior sessions','Lifestyle'],colors:['#d9b49b','#e9d0b6','#b4af94','#8d9ea2','#53504c']}
];
// All comparisons use the supplied original and edited photographs.
const examples={
 '0x01':{file:'P1010123.webp',editedFile:'P1010123-Duplicate.webp',ratio:'4 / 3'},
 '0x02':{file:'DSC08832_1.webp',editedFile:'DSC08832_1-2.webp',ratio:'1542 / 1031'},
 '0x03':{file:'AYR70057.webp',editedFile:'AYR70057-Duplicate.webp',ratio:'4 / 3'},
 '0x04':{file:'AY282543.webp',editedFile:'AY282543-2.webp',ratio:'3 / 4'},
 '0x05':{file:'AY282507.webp',editedFile:'AY282507-2.webp',ratio:'3 / 4'},
 '0x06':{file:'PA100273-Duplicate.webp',editedFile:'PA100273-Duplicate-2.webp',ratio:'4 / 3'},
 '0x07':{file:'AYR05537.webp',editedFile:'AYR05537-2.webp',ratio:'1365 / 2048'},
 '0x08':{file:'P7130569.webp',editedFile:'P7130569-2.webp',ratio:'2047 / 1536'},
 '0x09':{file:'AY282319.webp',editedFile:'AY282319-2.webp',ratio:'4 / 3'},
 '0x0A':{file:'AYR05397-3.webp',editedFile:'AYR05397-4.webp',ratio:'1365 / 2048'}
};
for(const p of presets){const e=examples[p.id];if(e){p.before='assets/'+e.file;p.after='assets/'+e.editedFile;p.ratio=e.ratio}}
const gallery=document.querySelector('#gallery');
for(const p of presets){
 const card=document.createElement('article'); card.className='preset'; card.dataset.category=p.cat; card.id=p.id;
 card.innerHTML=`<div class="compare" style="--palette:linear-gradient(120deg,${p.colors.join(',')});--photo-ratio:${p.ratio||'3 / 2'}"><div class="pane before"><img src="${p.before}" alt="Original photograph for ${p.name}"></div><div class="pane after"><img src="${p.after}" alt="Photograph edited with ${p.name}"></div><span class="label before-label">BEFORE</span><span class="label after-label">AFTER · EDITED</span><div class="divider"><span class="handle" aria-hidden="true">‹ &nbsp; ›</span></div><input class="slider" type="range" min="0" max="100" value="50" aria-label="Compare original and ${p.name} edit" aria-valuetext="50% original, 50% edited"></div><div class="body"><div class="meta"><span>${p.id} / ${p.kind}</span><span class="swatches" aria-label="Illustrative color palette">${p.colors.map(c=>`<i style="background:${c}"></i>`).join('')}</span></div><h3>${p.name}</h3><p>${p.desc}</p><div class="uses"><strong>Best for</strong><div class="tags">${p.uses.map(x=>`<span>${x}</span>`).join('')}</div></div></div>`;
 gallery.append(card);
 const cmp=card.querySelector('.compare'),slider=card.querySelector('.slider');
 slider.addEventListener('input',()=>{cmp.style.setProperty('--pos',slider.value+'%');slider.setAttribute('aria-valuetext',`${slider.value}% original, ${100-slider.value}% edited`)});

}
const filters=document.querySelectorAll('[data-filter]');filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});let count=0;for(const card of gallery.children){card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;if(!card.hidden)count++}document.querySelector('#count').textContent=`${count} preset${count===1?'':'s'}`}));
