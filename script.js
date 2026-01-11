// 1. STYLE SECTION (CSS)
const style = document.createElement('style');
style.textContent = `
    body { 
    font-family: 'Segoe UI', sans-serif; 
    margin: 0;
     background: #f4f7f6; 
     color: #181717ff;
      transition: 0.3s;
       }
    header { 
    background: white;
     padding: 20px; text-align: center; 
     border-bottom: 3px solid #4b68e7;
      }
    nav { 
    background: #4b68e7; 
    padding: 15px; 
    display: flex; 
    justify-content: center; 
    gap: 20px; 
    position: sticky; 
    top: 0; z-index: 1000; 
    }
    nav a { 
    color: white; 
    text-decoration: none; 
    font-weight: bold; 
    cursor: pointer; 
    padding: 8px 12px; 
    border-radius: 5px;
     }
    nav a:hover { 
    background: rgba(255,255,255,0.3); 
    }
    main { 
    max-width: 900px; 
    margin: 30px auto; padding: 20px;
    min-height: 80vh; 
    }
    .kaadh { 
    background: white; 
    padding: 25px; 
    border-radius: 12px; 
    box-shadow: 0 4px 12px rgba(0,0,0,0.1); 
    margin-bottom: 30px; 
    position: relative;
     }
    .badge-tirada { 
    background: #2943ef; 
    color: white; 
    padding: 5px 12px; 
    border-radius: 20px; 
    font-size: 12px; 
    font-weight: bold; 
    position: absolute; 
    top: 20px; 
    right: 20px;
     }
    pre { 
    background: #98b840ff; 
    color: #1d1f18ff; 
    padding: 15px; 
    border-radius: 8px; 
    overflow-x: auto; 
    font-size: 14px; 
    position: relative; 
    margin: 15px 0; 
    white-space: pre-wrap; 
    }
    .run-btn { 
    background: #28a745; 
    color: white; 
    border: none; 
    padding: 5px 10px; 
    border-radius: 4px; 
    cursor: pointer; 
    float: right; 
    font-weight: bold;
     }
    .run-btn:hover { 
    background: #218838; 
    }
    .profile-img { 
    width: 150px; 
    height: 150px; 
    border-radius: 50%; 
    object-fit: cover; 
    border: 4px solid #4b68e7; 
    }
    .info-tag { 
    display: inline-block; 
    background: #eef2ff; 
    color: #4b68e7; 
    padding: 5px 15px; 
    border-radius: 20px; 
    font-size: 14px; 
    font-weight: bold; 
    margin: 5px; 
    }
    .gmail-box { background: #f9f9f9; 
    padding: 10px; 
    border-radius: 8px; 
    border-left: 5px solid #d44638; 
    margin: 15px 0; 
    font-weight: bold;
    }
    .contact-item { 
    margin: 15px 0; font-size: 18px; 
    border-bottom: 1px solid #eee; 
    padding-bottom: 5px; 
    }
    .about-links a { 
    display: inline-block; 
    color: #4b68e7; 
    font-weight: bold; 
    text-decoration: none; 
    border: 2px solid #4b68e7; 
    padding: 8px 15px; 
    border-radius: 8px; 
    margin: 5px; 
    transition: 0.3s; 
    }
    .about-links a:hover { 
    background: #4b68e7; 
    color: white; 
    }
    footer { 
    background: #7c6363ff; 
    color: white; 
    padding: 30px 20px; 
    text-align: center; 
    margin-top: 40px; 
    }
`;
document.head.appendChild(style);

// 2. DATA SECTION (CHAPTERS)
const chapterData = [
    { 
        title: "Chapter 7: Objects", 
        count: 16,
        examples: [
            "const obj = {name:'Mohamed Idiris', id:'CS1501166'}; alert('Student: ' + obj.name);",
            "const obj = {email:'maxamedidiris555@gmail.com'}; alert('Email: ' + obj.email);",
            "const obj = {name:'Mohamed'}; obj.phone='+252 613028617'; alert('Phone: ' + obj.phone);",
            "const obj = {name:'Mohamed', age:25}; obj.age=26; alert('New Age: ' + obj.age);",
            "const obj = {name:'Mohamed', greet: function(){return 'Haye '+this.name}}; alert(obj.greet());",
            "function Person(n){this.name=n;} const p=new Person('Mohamed Bulle'); alert(p.name);",
            "function P(n){this.name=n;} P.prototype.say=function(){return 'Yo '+this.name;}; const x=new P('Mohamed'); alert(x.say());",
            "class User{constructor(n){this.name=n;} show(){return this.name;}} const u=new User('Mohamed'); alert(u.show());",
            "const obj={a:1, b:2, c:3}; for(let k in obj){ console.log(k+': '+obj[k]); } alert('Check Console!');",
            "const obj={name:'Mohamed', id:'CS1501166'}; alert(Object.keys(obj));",
            "const obj={name:'Mohamed', batch:'15'}; alert(Object.values(obj));",
            "const obj={name:'Mohamed'}; alert(JSON.stringify(Object.entries(obj)));",
            "const obj={name:'Mohamed', x:100}; delete obj.x; alert('Deleted: ' + JSON.stringify(obj));",
            "const obj={name:'Mohamed'}; alert('Has Name? ' + obj.hasOwnProperty('name'));",
            "const j='{\"user\":\"Mohamed\"}'; const o=JSON.parse(j); alert('Parsed: ' + o.user);",
            "const obj={user:'Mohamed', id:'CS1501166'}; alert(JSON.stringify(obj));"
        ]
    },
    { 
        title: "Chapter 8: DOM Manipulation",
        count: 20,
        examples: [
            "document.body.style.background='#e3f2fd'; alert('Background Changed');",
            "document.querySelector('h1').textContent='Mohamed Portal'; alert('Header Updated');",
            "const p=document.createElement('p'); p.textContent='By Mohamed Idiris Bulle'; document.body.appendChild(p);",
            "document.querySelector('header').style.backgroundColor='#4b68e7'; document.querySelector('header h1').style.color='white';",
            "document.body.style.fontSize='18px'; alert('Font adjusted');",
            "document.querySelector('.profile-img').style.border = '5px solid #28a745';",
            "alert('Nav Text: ' + document.querySelector('nav a').textContent);",
            "const h=document.querySelector('h1'); if(h) h.style.fontStyle='italic';",
            "document.querySelector('h1').innerHTML='<u>Mohamed Idiris Bulle</u>';",
            "document.body.style.fontFamily='Arial'; alert('Font changed');",
            "const li=document.createElement('li'); li.textContent='New Task Added'; document.body.appendChild(li);",
            "document.body.style.border='3px dashed #4b68e7'; alert('Border Added');",
            "document.querySelectorAll('nav a').forEach(a => a.style.textTransform='uppercase');",
            "alert('Current URL: ' + window.location.href);",
            "const d=document.createElement('div'); d.style.height='10px'; d.style.background='blue'; document.body.appendChild(d);",
            "document.querySelector('h1').innerText='Welcome Mohamed';",
            "window.scrollTo({top: 0, behavior: 'smooth'});",
            "alert('Width: ' + document.querySelector('main').offsetWidth + 'px');",
            "document.querySelector('nav').insertAdjacentHTML('afterend', '<marquee>Mohamed Idiris Bulle - CS1501166</marquee>');",
            "alert('Chapter 8 Done');"
        ]
    },
    { 
        title: "Chapter 9: Events",
        count: 25,
        examples: [
            "alert('1. Click: Mohamed Bulle active!');",
            "const n = prompt('2. Prompt: Magacaa Mohamed?'); alert('Soo dhawaaw ' + n);",
            "confirm('3. Confirm: Ma hubtaa Mohamed?');",
            "alert('4. Welcome to Batch 15!');",
            "document.body.style.background = 'lightyellow'; alert('5. BG is now Yellow!');",
            "alert('6. Screen Width: ' + screen.width);",
            "alert('7. Browser: ' + navigator.userAgent.slice(0,20));",
            "const r = Math.floor(Math.random()*100); alert('8. Random: ' + r);",
            "alert('9. Time: ' + new Date().toLocaleTimeString());",
            "alert('10. Mohamed ID: CS1501166');",
            "alert('11. Event: Ready!');",
            "alert('12. Online: ' + navigator.onLine);",
            "alert('13. System: Event Loop active!');",
            "alert('14. Security: Verified!');",
            "alert('15. Note: DOM is great!');",
            "alert('16. Code by Mohamed Bulle');",
            "alert('17. Handler Running!');",
            "alert('18. 100 + 100 = ' + (100+100));",
            "alert('19. Message Sent!');",
            "alert('20. Interface Refreshed!');",
            "alert('21. Key Listener ready!');",
            "alert('22. Mohamed Idiris Portfolio!');",
            "alert('23. True statement!');",
            "alert('24. Class B active!');",
            "alert('25. Final Example Finished!');"
        ]
    }
];

// 3. INTERFACE BUILDER
const h = document.createElement("header"); 
h.innerHTML = "<h1>Mohamed Idiris Bulle</h1>"; 
document.body.appendChild(h);

const n = document.createElement("nav");
const menu = [{n:"HOME",i:"home"}, {n:"CHAPTERS",i:"chapters"}, {n:"ABOUT",i:"about"}, {n:"CONTACT",i:"contact"}];
menu.forEach(m => {
    const a = document.createElement("a"); 
    a.textContent=m.n; 
    a.onclick=()=>loadPage(m.i); 
    n.appendChild(a);
});
document.body.appendChild(n);

const mainArea = document.createElement("main"); 
document.body.appendChild(mainArea);

// 4. NAVIGATION LOGIC
function loadPage(page) {
    mainArea.innerHTML = "";
    if (page === "home") {
        mainArea.innerHTML = `<div class="kaadh" style="text-align:center;"><h1>Ku soo dhawaaw</h1><p>Mashruuca JavaScript - Batch 15 (Class B)</p><p>By: <b>Mohamed Idiris Bulle</b></p></div>`;
    } 
    else if (page === "chapters") {
        chapterData.forEach(ch => {
            const div = document.createElement("div"); 
            div.className = "kaadh";
            div.innerHTML = `<span class="badge-tirada">${ch.count} Ex</span><h2>${ch.title}</h2><hr>`;
            ch.examples.forEach(ex => {
                const pre = document.createElement("pre"); 
                pre.textContent = ex;
                const btn = document.createElement("button"); 
                btn.className="run-btn"; btn.textContent="Run ▶";
                btn.onclick = () => { try { eval(ex); } catch(err) { alert("Error: " + err); } };
                pre.prepend(btn); div.appendChild(pre);
            });
            mainArea.appendChild(div);
        });
    }
    else if (page === "about") {
        mainArea.innerHTML = `
            <div class="kaadh" style="text-align: center;">
                <img src="y.jpg" class="profile-img" onerror="this.src='https://ui-avatars.com/api/?name=Mohamed+Idiris&background=4b68e7&color=fff&size=150'">
                <h2>Mohamed Idiris Bulle</h2>
                <div>
                    <span class="info-tag">Batch 15</span> 
                    <span class="info-tag">Class B</span>
                    <span class="info-tag">ID: CS1501166</span>
                    <span class="info-tag">group blood:  B+</span>
                    <span class="info-tag">Skills:  Programing</span>
                </div>
                <div class="gmail-box">📧 maxamedidiris555@gmail.com</div>
                <p>waa ardey dhigta jaziira university</p>
                <div class="about-links">
                    <a href="https://alfurqanpharmaceutical.com/contact-us/" target="_blank">🔗 pharmacy Project 1</a>
                    <a href="https://alfurqanpharmaceutical.com/contact-us/" target="_blank">🔗pharmacy  Project 2</a>
                </div>
            </div>`;
    }
    else if (page === "contact") {
        mainArea.innerHTML = `
            <div class="kaadh">
                <h2 style="color:#4b68e7; text-align:center;">Contact Me</h2>
                <hr>
                <div class="contact-item">🆔 <b>ID:</b> CS1501166</div>
                <div class="contact-item">📧 <b>Email:</b> maxamedidiris555@gmail.com</div>
                <div class="contact-item">📞 <b>Phone:</b> +252 613028617</div>
                <div style="text-align:center; margin-top:20px;">
                    <a href="mailto:maxamedidiris555@gmail.com" class="run-btn" style="float:none; padding:12px 25px; text-decoration:none; display:inline-block;">Send Email Now</a>
                </div>
            </div>`;
    }
}

// 5. FOOTER
const footer = document.createElement("footer");
footer.innerHTML = `<p>© ${new Date().getFullYear()} Mohamed Idiris Bulle. All Rights Reserved.</p>`;
document.body.appendChild(footer);

loadPage("home");