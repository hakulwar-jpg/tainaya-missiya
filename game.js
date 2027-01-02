const $=id=>document.getElementById(id),stage=$('stage')
let nick,hard,hide,step=0,talk='',voice=window.speechSynthesis
const caches=[
 ['Без подарка','Свет вернулся! Теперь наш корабль снова виден из самых дальних уголков космоса.'],
 ['Под подушкой','Днём я жду тебя в кровати, ночью берегу твои сны. Положи на меня голову, а потом загляни под меня.','Подними подушку на кровати.'],
 ['Под столом','У меня есть спинка? Нет. Зато есть ножки и широкая плоская крыша. За мной обедают. Загляни под крышу!','Загляни под стол.'],
 ['На диване под пледом','На мне сидят всей семьёй, а иногда и спят. На мне лежит тёплая накидка. Что она прячет?','Приподними плед на диване.'],
 ['В рюкзаке','У меня есть две лямки и карманы. Сам я не хожу, зато катаюсь на спине. Открой меня!','Проверь свой рюкзак.'],
 ['В коробке с игрушками','Здесь отдыхают куклы, машинки и кубики. Поищи среди них нового гостя!','Загляни в коробку с игрушками.']
]
function page(content){voice?.cancel();stage.innerHTML='<section class="panel">'+content+'</section>';window.scrollTo(0,0);let h=stage.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})}
$('info').onclick=()=>$('guide')?$('guide').scrollIntoView():$('help').showModal()
$('resume').onclick=()=>$('help').close()
$('exit').onclick=()=>location.reload()
$('play').onclick=$('again').onclick=()=>{
 page('<small>Настройка для взрослых</small><h2>Кто летит с Лисом?</h2><label for="nick">Позывной пилота</label><input id="nick" maxlength="18" placeholder="Например, Комета" autocomplete="off"><label for="level">Сложность</label><select id="level"><option>6–7 лет</option><option>8–10 лет</option></select><label for="hide">Где спрятан подарок?</label><select id="hide">'+caches.map(c=>'<option>'+c[0]+'</option>').join('')+'</select><p class="note">Заранее спрячьте сюрприз в безопасном месте. Используйте выдуманный позывной. При озвучке устройство может передать текст голосовому сервису.</p><button id="go" class="gold">Передать телефон пилоту</button>')
 $('go').onclick=()=>{
 nick=$('nick').value.replace(/[^а-яёa-z -]/gi,'').trim()||'Комета';hard=$('level').selectedIndex===1;hide=$('hide').selectedIndex
 run()
 }
}
function say(){
 if(!voice||!window.SpeechSynthesisUtterance)return message('Озвучка недоступна. Попроси взрослого прочитать задание.')
 voice.cancel();let u=new SpeechSynthesisUtterance(talk);u.lang='ru-RU';u.rate=.95
 const v=voice.getVoices().filter(v=>v.lang.startsWith('ru'))
 if(v.length)u.voice=v.find(v=>v.localService)||v[0]
 u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))message('Голос недоступен. Прочитайте задание вместе.')}
 voice.speak(u)
}
function message(s){if($('msg'))$('msg').textContent=s}
function puzzle(title,text,signal,options,right,hint,spoken){
 talk=title+'. '+text+' '+(spoken||'')+(options.length>1?' Варианты. '+options.join('. '):'')
 page('<div class="line"><img class="face" alt="Лис" src="./fox.webp"><small>Этап '+(step+1)+' из 5</small><button class="link" id="voice">Озвучить</button></div><div class="track">'+[0,1,2,3,4].map(i=>'<b class="'+(i<=step?'lit':'')+'"></b>').join('')+'</div><h2>'+title+'</h2><p>'+text+'</p>'+(signal?'<div class="signal" id="signal">'+signal+'</div>':'')+'<div class="answers" id="choices"></div><p role="status" id="msg" class="msg"></p><div class="foot"><button id="hint" class="link">Подсказка</button></div>')
 $('voice').onclick=say
 $('hint').onclick=()=>{message(hint);talk=hint;}
 for(let a of options){
 let b=document.createElement('button');b.textContent=a;$('choices').append(b)
 b.onclick=()=>{if(a!==right){message('Пока не получилось. Попробуем ещё раз?');return}
 voice?.cancel();if(step===4)return finish()
 $('choices').innerHTML='<button class="gold" id="next">Дальше</button>'
 $('hint').hidden=true
 message(['Есть сигнал! Лис поймал твоё сообщение.','Двигатели запущены!','Получилось! Скафандр в порядке.','Маяк снова горит! Открываем послание.'][step])
 $('next').onclick=()=>{step++;run()}
 }
 }
}
function run(){
 switch(step){
 case 0:return puzzle('Приём, '+nick+'!','Я Лис, пилот «Искры». Звезда сбежала из маяка! Помоги найти её след. '+(hard?'Удвой число звёзд и вычти число лун.':'Сколько здесь звёзд? Луны не считай.'),'★ ☾ ★ ★ ☾ ★',hard?['4','6','8']:['3','4','6'],hard?'6':'4',hard?'Сложи четыре и четыре. Теперь отними две луны.':'У звезды пять лучей. Считай только звёзды по одной.','Звезда, луна, звезда, звезда, луна, звезда.')
 case 1:return puzzle('Код запуска','Двигатели мигают по порядку. '+(hard?'Какие два числа исчезли?':'Какой цвет будет следующим?'),hard?'2 · 4 · 7 · 11 · ? · ?':'🔵 🟠 🟠 🔵 🟠 🟠 ❓',hard?['15 и 19','16 и 22','14 и 16']:['Синий','Оранжевый','Белый'],hard?'16 и 22':'Синий',hard?'Сначала прибавили 2, потом 3 и 4. Теперь прибавь 5, а потом 6.':'Цвета повторяются тройками. Вспомни первый кружок.',hard?'Два, четыре, семь, одиннадцать.':'Синий, оранжевый, оранжевый, синий, оранжевый, оранжевый.')
 case 2:return puzzle('Проверка скафандра','Пора размяться! Передай телефон взрослому. '+(hard?'Найди глазами три круглых предмета и покажи локтями, как вращаются планеты.':'Покажи два круглых предмета и медленно помаши руками, как в невесомости.'),'',['Готово!'],'Готово!','Подойдут часы, мяч или пуговица. Если двигаться неудобно, просто назови предметы.')
 case 3:return puzzle('След кометы',hard?'Читай только каждую вторую букву, начиная со второй. Какое слово посылает звезда?':'Звезда написала слово задом наперёд. Прочитай его справа налево.',hard?'А С Д В О Е Л Т':'К Я А М',hard?['СНЕГ','СВЕТ','СЛЕД']:['ЛУНА','МАРС','МАЯК'],hard?'СВЕТ':'МАЯК',hard?'Первая пара даёт С, вторая даёт В.':'Начни с буквы М. Вторая буква — А.',hard?'А, эс, дэ, вэ, о, е, эл, тэ.':'Ка, я, а, эм.')
 case 4:return hide?puzzle('Секретный тайник','Звезда оставила для тебя подарок! Ищи вместе со взрослым. Вот загадка. '+caches[hide][1],'',['Подарок найден!'],'Подарок найден!',caches[hide][2]):puzzle('Курс домой','Маяк указывает на голубую планету. На ней есть океаны, леса и твой дом. Куда летим?','',['Венера','Земля','Юпитер'],'Земля','Назови планету, на которой мы живём.')
 }
}
function finish(){
 
 page('<div class="award"><h3>Лис и пропавшая звезда</h3><img src="./icon.svg" width="100" alt="Золотая звезда"><small>Миссия выполнена</small><h2>Пилот '+nick+'</h2><p>Золотая звезда за спасение «Искры»! Спасибо за помощь, капитан. До встречи на орбите!</p><button id="print">Распечатать диплом</button><button id="replay" class="gold">Начать заново</button><button class="link" id="parent">Передать взрослому</button></div>')
 $('print').onclick=()=>window.print();$('replay').onclick=()=>location.reload()
 $('parent').onclick=survey
}
function invitation(host, atFinish){
 if(!host)return
 const url='https://hakulwar-jpg.github.io/tainaya-missiya/'
 const text='У Лиса пропала звезда. Сыграем в два экипажа? Каждая семья пройдёт пять заданий у себя дома. Потом созвонимся и загадаем друг другу по загадке. Квест для детей 6–10 лет, нужен только телефон.'
 const preview=document.createElement('p')
 preview.className='invitation'
 preview.textContent=text+'\n'+url
 const action=document.createElement('button')
 action.id=atFinish?'share':'inviteShare'
 action.className='gold'
 action.textContent=navigator.share?'Поделиться приглашением':'Скопировать приглашение'
 const status=document.createElement('div')
 status.className='note'
 status.setAttribute('role','status')
 host.append(preview,action,status)
 action.onclick=async()=>{
  status.textContent=''
  if(navigator.share){
   try{await navigator.share({title:'Лис и пропавшая звезда',text,url});return}
   catch(e){if(e.name==='AbortError')return}
  }
  try{
   await navigator.clipboard.writeText(preview.textContent)
   status.textContent='Приглашение скопировано. Вставьте его в сообщение друзьям.'
  }catch{
   status.textContent='Выделите и скопируйте текст приглашения выше вместе со ссылкой.'
  }
 }
}
invitation($('inviteTools'),false)
function survey(){
 page('<small>Для взрослых</small><h2>Продолжим игру?</h2><p>Предложите друзьям собрать второй экипаж. Пока они проходят квест, выберите дома предмет и придумайте о нём загадку.</p><div id="inviteTools"></div><p class="extra"><a href="./detektiv.html">Мини-детектив на двоих · 8+</a></p><p class="extra"><a href="./zagadki.html">Пять загадок для поиска подарка дома</a></p><p class="extra winter"><a href="./novogodniy-kvest.html">Новогодний квест · 6 карточек для печати</a></p><p class="extra">Новые игры для родителей в <a href="https://max.ru/join/zENYY5-0kXrMdmMyuaeI2r-VI0hYV0WahjetMonwtp4" rel="noopener noreferrer" target="_blank">MAX</a> и <a href="https://ok.ru/group/70000061380793" target="_blank" rel="noopener noreferrer">Одноклассниках</a></p><a href="./">Вернуться на главную</a>')
 invitation($('inviteTools'),true)
}


if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{if($('offline'))$('offline').textContent='Можно играть без сети'}).catch(()=>{})
