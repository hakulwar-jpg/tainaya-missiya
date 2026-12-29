const cards=[["Операция «Снежинка»","И","Снежный вихрь унёс звезду с моей ракеты! Сохраняй буквы на карточках. Первая подсказка там, где живут пять пальцев, а отдельная комната есть только у большого."],["Тёплый сигнал","С","В варежке нашёлся след из снежинок. Поймай ладонями три невидимые снежинки. Теперь отыщи то, что имеет спинку и четыре ножки, но никогда не ходит."],["Космическая почта","К","Повернись на месте, как маленькая планета. Дальше летим к предмету, где сотни листьев, но ни одной ветки. Внутри живут истории."],["Зимняя сказка","Р","Назови сказочного героя, которому пригодился бы шарф. Следующий сигнал идёт от мягкого облака. Каждую ночь на него опускается твоя голова."],["Звёздный пароль","А","Прочитай пять букв по порядку. Это имя моего корабля! Скажи пароль взрослому и ищи сюрприз там, где после игры отдыхают кубики и машинки."],["Звезда спасена!","★","Ты вернул свет на борт «Искры». Теперь мы снова видим путь домой. Прими подарок и загадай желание! С Новым годом, пилот!"]]
const labels=['Дальше','Дальше','Дальше','Дальше','Нашли подарок']
const get=id=>document.getElementById(id)
get('send').onclick=async()=>{
 const url='https://hakulwar-jpg.github.io/tainaya-missiya/novogodniy-kvest.html'
 try{if(navigator.share)await navigator.share({title:'Операция «Снежинка»',text:'Новогодний квест для детей дома. Можно играть прямо с телефона.',url})
 else{await navigator.clipboard.writeText(url);get('copy').textContent='Ссылка скопирована'}}
 catch(e){if(e.name!=='AbortError')get('copy').textContent=url}
}
function show(i){
 const [title,letter,body]=cards[i],a=document.querySelector('article')
 a.innerHTML='<small>Карточка '+(i+1)+' из 6</small><h2 tabindex="-1">'+title+'</h2><p>'+body+'</p><div class="signal">'+(i===5?'★ ИСКРА ★':cards.slice(0,i+1).map(c=>c[1]).join(' '))+'</div><div class="answers">'+(i===5?'<a class="gold" href="./?from=guide">Новая миссия</a>':'<button class="gold" id="next">'+labels[i]+'</button>')+(i?'<button id="prev">Назад</button>':'')+'</div><p class="extra"><a href="./novogodniy-kvest.html">К инструкции</a></p>'
 if(i<5)get('next').onclick=()=>show(i+1)
 if(i)get('prev').onclick=()=>show(i-1)
 a.querySelector('h2').focus();scrollTo(0,0)
}
get('phone').onclick=()=>show(0)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{})
