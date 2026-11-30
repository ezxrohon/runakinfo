const config={
 weather:{title:"Weather Forecast",desc:"Enter a city name to view current conditions and the 5-day forecast.",label:"City name",placeholder:"e.g. Mumbai",tool:"weather"},
 bgmi:{title:"BGMI Player Lookup",desc:"Look up public game profile information using a BGMI UID.",label:"BGMI UID",placeholder:"Enter player UID",tool:"bgmi"},
 freefire:{title:"Free Fire Player Lookup",desc:"Look up public game profile information using a Free Fire UID.",label:"Free Fire UID",placeholder:"Enter player UID",tool:"freefire"},
 ip:{title:"IP Information",desc:"View basic public network information. Results are approximate and do not identify a person.",label:"Public IP address",placeholder:"e.g. 8.8.8.8",tool:"ip"},
 pinterest:{title:"Pinterest Search",desc:"Search public Pinterest image and video results. Respect creator rights and platform terms.",label:"Search keywords",placeholder:"e.g. Naruto wallpaper",tool:"pinterest"},
 "pin-image":{title:"Pinterest Image Generator",desc:"Generate an image from a text prompt using the available image endpoint.",label:"Image prompt",placeholder:"e.g. anime city at sunset",tool:"pin-image"},
 live:{title:"Live Cricket Matches",desc:"Fetch the current match listing. The input is not required.",label:"Optional",placeholder:"Leave blank to load live matches",tool:"live"},
 "cricket-search":{title:"Cricket Match Search",desc:"Search match listings by team name or country code.",label:"Team / country code",placeholder:"e.g. IND",tool:"cricket-search"},
 player:{title:"Cricket Player Search",desc:"Search for a public cricket player profile by name.",label:"Player name",placeholder:"e.g. Virat Kohli",tool:"player"}
};
let selected=null,lastResponse=null;
const panel=document.querySelector("#runner"),form=document.querySelector("#lookupForm"),input=document.querySelector("#query"),output=document.querySelector("#output"),submit=document.querySelector("#submitBtn"),copy=document.querySelector("#copyBtn");
document.querySelectorAll(".tool-card").forEach(card=>card.addEventListener("click",()=>openTool(card.dataset.tool)));
function openTool(key){selected=config[key];panel.classList.add("active");document.querySelector("#panelTitle").textContent=selected.title;document.querySelector("#panelDesc").textContent=selected.desc;document.querySelector("#inputLabel").textContent=selected.label;input.placeholder=selected.placeholder;input.required=key!=="live";input.value="";output.textContent="Your API response will appear here.";lastResponse=null;copy.disabled=true;panel.scrollIntoView({behavior:"smooth",block:"start"});input.focus()}
document.querySelector("#closePanel").onclick=()=>panel.classList.remove("active");
document.querySelector("#filter").addEventListener("input",e=>{const q=e.target.value.toLowerCase();document.querySelectorAll(".tool-card").forEach(c=>c.hidden=!c.innerText.toLowerCase().includes(q))});
form.addEventListener("submit",async e=>{e.preventDefault();if(!selected)return;const q=input.value.trim();if(selected.tool!=="live"&&!q)return;submit.disabled=true;submit.textContent="Loading…";output.textContent="Requesting API…";lastResponse=null;copy.disabled=true;
 try{const url=new URL("/api/tool",location.origin);url.searchParams.set("tool",selected.tool);if(q)url.searchParams.set("q",q);const res=await fetch(url);if(!res.ok){let errData;try{errData=await res.json()}catch{errData={error:"Request failed"}}throw new Error(errData.error||"Request failed")}
 if(selected.tool==="pin-image"){const blob=await res.blob();const imageUrl=URL.createObjectURL(blob);output.innerHTML="";const img=document.createElement("img");img.src=imageUrl;img.alt="Generated image";img.style.maxWidth="100%";img.style.borderRadius="14px";output.appendChild(img);lastResponse={success:true,message:"Image generated",content_type:blob.type};copy.disabled=true;}else{const data=await res.json();lastResponse=data;output.textContent=JSON.stringify(data,null,2);copy.disabled=false;}}
 catch(err){output.textContent=JSON.stringify({success:false,error:err.message},null,2)}
 finally{submit.disabled=false;submit.innerHTML='Run tool <span>→</span>'}
});
copy.onclick=async()=>{if(lastResponse){await navigator.clipboard.writeText(JSON.stringify(lastResponse,null,2));copy.textContent="Copied!";setTimeout(()=>copy.textContent="Copy JSON",1200)}};
