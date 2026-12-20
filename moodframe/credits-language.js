// Interface language, film credits and search are independent of the viewing market.
(() => {
 'use strict';
 const bucket='mf2-language',languages=['zh','en'];
 function detect(langs=[]){
   for(const tag of langs){const code=String(tag).toLowerCase().split(/[-_]/)[0];if(['zh','cmn','yue'].includes(code))return 'zh';if(code==='en')return 'en'}
   return 'en';
 }
 const browser=()=>detect([...(globalThis.navigator?.languages||[]),globalThis.navigator?.language||'']);
 const param=typeof location==='undefined'?null:new URLSearchParams(location.search).get('lang');
 let manual;
 try{manual=localStorage.getItem(bucket)}catch{}
 let choice=languages.includes(param)?param:languages.includes(manual)?manual:'auto';
 let active=choice==='auto'?browser():choice;
 const en=()=>active==='en',t=(a,b)=>en()?b:a;
 const words={传记:'Biography',剧情:'Drama',
 风景:'Landscapes',乡村:'Country life',成长:'Coming of age',家庭:'Family',远行:'Travel',温暖:'Warmth',慢节奏:'Slow pace',冒险:'Adventure',职场:'Work',奇幻:'Fantasy',重新出发:'Fresh starts',动画:'Animation',音乐:'Music',人生:'Life choices',安静:'Quiet',美食:'Food',日常:'Everyday life',独处:'Solitude',童年:'Childhood',喜剧:'Comedy',悬疑:'Mystery',黑色幽默:'Dark comedy',对称构图:'Symmetry',怀旧:'Nostalgia',视觉:'Cinematography',友情:'Friendship',科幻:'Sci-fi',浪漫:'Romance',亲情:'Family ties',反转:'Plot twists',动作:'Action',犯罪:'Crime',烧脑:'Mind games',青春:'Youth',动物:'Animals',遗憾:'Regret',香港:'Hong Kong',粤语:'Cantonese',都市:'City life',夜色:'After dark',霓虹:'Neon',身份:'Identity',武侠:'Wuxia',运动:'Sports',内地:'Mainland China',灾难:'Disaster',现实:'Realism',历史:'History',台湾:'Taiwan',文化差异:'Culture clash',日本:'Japan',校园:'School',艺术:'Art',海边:'Seaside',时间循环:'Time loop',惊悚:'Thriller',韩国:'South Korea',恐怖:'Horror',印度:'India',泰国:'Thailand',太空:'Space',美国:'USA',战争:'War',幽默:'Humour',英国:'UK',心理:'Psychology',对话:'Dialogue',法庭:'Courtroom',经典:'Classics',商业:'Business',歌舞:'Musicals',德国:'Germany',意大利:'Italy',拉脱维亚:'Latvia',定格动画:'Stop motion',短片:'Shorts',比利时:'Belgium',功夫片:'Kung fu',纪录片:'Documentary',伊朗:'Iran',新加坡:'Singapore',印度尼西亚:'Indonesia',越南:'Vietnam',法国:'France',爱尔兰:'Ireland',西班牙:'Spain',丹麦:'Denmark',挪威:'Norway',芬兰:'Finland',瑞典:'Sweden',波兰:'Poland',捷克斯洛伐克:'Czechoslovakia',苏联:'Soviet Union',阿根廷:'Argentina',巴西:'Brazil',墨西哥:'Mexico',塞内加尔:'Senegal',毛里塔尼亚:'Mauritania',澳大利亚:'Australia',新西兰:'New Zealand',瑞士:'Switzerland',加拿大:'Canada',中国大陆:'Mainland China',
 爱情:'Romance',治愈:'Comfort',华语:'Chinese cinema',全部:'All',被治愈:'Unwind',笑一笑:'Laugh',去远方:'Escape',动动脑:'Think',哭一场:'Cry',找回动力:'Get inspired',不介意:'No preference',避开沉重剧情:'Nothing heavy',避开爱情主线:'No romance',隐藏看过的:'Hide watched',避开恐怖惊悚:'No horror or thrillers',随心:'Surprise me',不限:'Any',
 直接选片:'Skip to finder',幕间放映室:'Moodframe cinema',幕间主页:'Moodframe home',主要功能:'Navigation',对话选片:'Film chat',双人选片:'For two',以片找片:'Find similar',我的片单:'My list',环境音:'Sound',开启环境音:'Sound on',关闭环境音:'Sound off',暂停动效:'Pause motion',恢复动效:'Resume motion',全屏:'Full screen',退出全屏:'Exit full screen',浏览器未允许全屏显示:'Full screen is unavailable.','当前浏览器未能播放声音，请再试一次':'Try enabling sound again.',
 输入心情或电影名称:'Enter your mood or a film title',设置时长和内容偏好:'Set time and preferences',开始选片:'Find a film',快速选片:'Quick picks',有点累:'Worn out',想笑一笑:'Laugh',一个人看:'Solo night',浏览片库:'Library',切换银幕背景:'Change scene',雨夜的士:'Midnight Taxi',夏日列车:'Summer Rail',落日海岸:'Last Light',
 幕间片库:'Film library',观影报告:'Taste report','搜片名、导演、拼音或关键词':'Search films, directors or genres',搜索片库:'Search library',主题片单:'Curated collections',选择类型:'Choose a genre',更多类型:'More genres',收起类型:'Show fewer',地区:'Region',全部地区:'All regions',片长:'Runtime',全部片长:'Any length','60 分钟内':'Up to 60 min','90 分钟内':'Up to 90 min','91–120 分钟':'91–120 min',超过两小时:'Over 2 hours',年代:'Decade',全部年代:'All decades',排列方式:'Sort films',编辑精选:'Staff picks',年份从新到旧:'Newest first',年份从旧到新:'Oldest first',片长从短到长:'Shortest first',香港观影平台:'Hong Kong providers',香港区平台:'HK services',串流片源:'Streaming',可租或买:'Rent or buy',按香港区平台筛选:'Hong Kong services',清除筛选:'Reset filters',抽一部:'Surprise me',只看新增:'New films',跳到片库页:'Jump to page','仅筛选已核实的香港区片源，资料更新于 2026.12.14。':'Verified Hong Kong listings only. Checked 14 Dec 2026.',回到片库筛选:'Back to filters',筛选:'Filters',片库与推荐说明:'About Moodframe',回到放映室:'Back to top',关闭:'Close',返回:'Back',上一页:'Previous',下一页:'Next',回到筛选:'Back to filters',清空筛选:'Clear filters','没有符合这些条件的电影。':'No films match your filters.',
 银幕里的香港:'Hong Kong on film',把日子过慢一点:'Slow living',谜底在最后:'Keep guessing',今晚的偏好:'Tonight’s preferences',重置:'Reset',应用偏好:'Apply','有多久？':'How much time do you have?','希望看完之后…':'What are you in the mood for?',其他偏好:'Other preferences',随机放映:'Surprise pick',从当前片库抽取:'From your filters',暂时没找到合适的电影:'No matches yet','这次没有匹配的影片。试试更短的关键词，比如「港片」或「想笑一笑」，也可以放宽时长和内容偏好。':'Try “Hong Kong” or “make me laugh”, or change your time limit and filters.',重置偏好:'Reset preferences',重新选片:'Try again',聊聊再选:'Ask in chat',接着聊:'Discuss this film',已看过:'Watched',标记看过:'Mark watched',找相似影片:'Find similar',上一部:'Previous film',换一部:'Another film',返回片库:'Back to library',调整偏好:'Edit choices',生成双人票:'Get a ticket for two',今晚就看它:'Pick this film',选一部你喜欢的电影:'Pick a film you love',在片库中搜索:'Search films',输入片名或导演:'Title or director','片库里暂时没有这部电影。':'No matches. Try a different title or director.','你最喜欢它的哪一点？':'What did you like about it?',整体感觉:'The overall feel',猜你喜欢:'For you','暂时没有合适的新片，试试收藏其他电影。':'Try saving a few different films.','先收藏一部喜欢的电影，这里就会出现相似的新片。':'Save a favourite to see similar films.','点海报上的爱心，把想看的电影留在这里。':'Tap the heart on a poster to save it here.','在电影详情中标记看过，留下观影记录。':'Mark films as watched to track them here.',我们的双人票:'A ticket for two',今晚的电影票:'Your ticket',日期:'Date',放映时间:'Showtime',完成:'Done',保存票根:'Save ticket',在哪看:'Where to watch',观影地区:'Viewing region',豆瓣查片:'Douban',搜索预告:'Find a trailer',搜索片名:'Search title',前往平台:'Open',腾讯视频:'Tencent Video',爱奇艺:'iQIYI',优酷:'Youku',查香港片源:'Check HK',官网预告:'Official trailer',搜预告:'Find trailer',预告片:'Trailer',先看片段:'Preview',先导预告:'Teaser',查找预告:'Find trailer',查找其他版本:'Other versions','在 YouTube 打开':'Watch on YouTube',麦兜官网:'McDull official site',
 聊聊今晚:'Film chat',本机模型选项:'On-device model settings',告诉幕间你的想法:'Tell us what you feel like watching',发送:'Send',撤回:'Undo',重新开始:'Start over','今天过得怎么样？':'How was your day?','从一句心情开始。你随时可以换个口味，':'Start with a mood. You can change your mind','或告诉我还有多少时间。':'or add a time limit at any point.',用本地结果:'Use instant pick',在这台设备上选片:'On-device AI',返回对话:'Back to chat',取消下载:'Cancel download',关闭Qwen:'Turn off Qwen','关闭 Qwen':'Turn off Qwen',同意下载并开启:'Download and enable',选几部喜欢的电影:'Choose your favourites','选一部就能生成报告，选得越多，越容易看出共同点。手选不会改变你的片单。':'Pick at least one. More films reveal patterns. This won’t change your list.',搜索报告影片:'Search for a film','搜片名、导演或拼音':'Search by title or director',只看已选:'Selected only',选择喜欢的影片:'Choose favourites',清空:'Clear',取消:'Cancel',生成报告:'Create report',影片元素:'Film themes',常见元素:'Recurring themes','点开标签可查看对应影片。':'Open a theme to see the films.',下一部看什么:'What to watch next','没有更多匹配的新片了，可以手选另一组喜欢的电影。':'Pick another set of films to see new suggestions.',用我的片单:'Use my list',修改选片:'Edit picks',手选影片:'Pick films',保存海报:'Save poster',
 '浏览器未允许保存，本次打开期间仍可使用':'Storage is unavailable. Changes last for this visit.',已从片单移除:'Removed from your list',已加入观影记录:'Marked as watched',已从观影记录移除:'Removed from watched',这一组已经全部看过了:'You’ve seen every film in this selection.',
 '还没选片，点「只看已选」返回全部影片。':'Turn off “Selected only” to see all films.','没有匹配的电影，换个关键词试试。':'No match. Try another keyword.','没能导出海报，请检查浏览器下载设置。':'Check that your browser allows downloads.',
 '可选 · Qwen 2.5 0.5B':'Optional · Qwen 2.5 0.5B','本次未能加载模型，请检查网络与设备支持。仍可使用本地选片。':'Could not load Qwen. Check your device and connection. Instant picks still work.','此环境暂不支持在本机运行 Qwen，基础模式仍可使用。':'This device cannot run Qwen. Instant picks are available.','基础模式用中英文分类模型识别心情，记住你提到的条件，再从片库中推荐。无需下载额外模型。':'Instant picks use a local intent classifier and your filters. No extra download is needed.','开启后，模型会从最多 5 部符合条件的电影里挑一部，并写一段推荐。生成内容可能有误。':'Qwen picks from up to five eligible films. Its suggestions may contain errors.','首次使用会从 Hugging Face 和 GitHub 等下载约 300 MB 的模型及运行文件。需要支持 FP16 的 WebGPU 和约 1 GB 可用显存。浏览器可能保留缓存，对话在本机处理。':'The first download is about 300 MB from Hugging Face and GitHub. Requires WebGPU with FP16 and about 1 GB of free video memory. Your browser may cache the files. Chat stays on this device.',
 '生成暂时不可用，已显示本地推荐':'Showing instant picks while Qwen is unavailable.','模型未加载，基础选片仍可用':'Qwen unavailable. Instant picks still work.', 'Qwen 已就绪，下次对话开始使用':'Qwen is ready for your next message.'
 };
 const word=s=>en()&&Object.hasOwn(words,s)?words[s]:s;
 const title=f=>en()?f.en:f.title;
 const director=f=>en()?window.MF_EN[f.id][0]:f.director;
 const synopsis=f=>en()?window.MF_EN[f.id][1]:f.synopsis;
 const warning=f=>en()?window.MF_EN[f.id][2]:f.warning;
 const traits=f=>f.traits.filter(x=>x!==f.region&&x!=='粤语');
 const tags=f=>en()?traits(f).slice(0,3).map(word):f.tags.slice(0,2);
 const mins=m=>m+t(' 分钟',' min');
 const count=m=>en()?m+(m===1?' film':' films'):m+' 部影片';
 const format=f=>[f.year,mins(f.mins),word(f.region)].join(' · ');
 const reason=f=>{
   if(!en())return f.why||f.reason;
   if(f.from!=null){
     const source=window.MF.films[f.from],shared=traits(f).filter(k=>source.traits.includes(k)).slice(0,2).map(word);
     return 'Because you saved '+source.en+' · '+(source.director===f.director?'Same director':shared.join(' / ')||'Similar mood');
   }
   const cue=f.matchCue;
   const seed=window.MF.films[cue?.seed];
   if(seed)return 'In common with '+seed.en+' · '+(cue.same?'Same director':cue.trait?word(cue.trait):'Similar mood');
   const insight={heal:'A pick for a quiet reset',escape:'A change of scenery',laugh:'A pick for a good laugh',cry:'A chance to let it out',inspire:'A little push to get going',think:'A story to puzzle over'};
   return (insight[cue?.goal||f.goals[0]]||'A pick for tonight')+' · '+tags(f).slice(0,2).join(' / ');
 };
 // Fixed labels use the original Chinese text as keys. User-entered text is never translated.
 const bindings=[];
 function paint(root,bind=false){
   if(!root||(!en()&&!bind))return;
   function map(node,attr){
     const original=attr?node.getAttribute(attr):node.nodeValue,key=original?.trim();
     if(!key||!Object.hasOwn(words,key))return;
     const render=()=>{const text=original.replace(key,word(key));if(attr)node.setAttribute(attr,text);else node.nodeValue=text};
     if(bind)bindings.push(render);render();
   }
   for(const el of [root,...root.querySelectorAll('[aria-label],[title],[placeholder],optgroup')]){
     for(const attr of ['aria-label','title','placeholder','label'])if(el.hasAttribute(attr))map(el,attr)
   }
   const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
   while(walk.nextNode()){
     const n=walk.currentNode;
     if(!n.parentElement.closest('.spoken,.chosen,[data-literal],script,style,svg'))map(n);
   }
 }
 function apply(){
   document.documentElement.lang=en()?'en':'zh-CN';
   document.title=t('幕间 Moodframe · 今晚，看哪一部？','Moodframe · What fits tonight?');
   for(const fn of bindings)fn();
   for(const b of document.querySelectorAll('[data-lang]')){
     const k=b.dataset.lang;b.setAttribute('aria-pressed',k===choice);b.classList.toggle('detected',choice==='auto'&&k===active);
     if(k==='auto'){b.title=t('跟随浏览器语言','Use browser language');b.setAttribute('aria-label',b.title)}
   }
   for(const b of document.querySelectorAll('[data-switch]')){
     b.textContent=t('EN','中文');b.title=t('Switch to English','切换至中文');b.setAttribute('aria-label',b.title);
   }
   for(const x of document.querySelectorAll('[data-languages]'))x.setAttribute('aria-label',t('语言','Language'));
 }
 function start(onChange){
   paint(document.querySelector('.skip'),true);paint(document.querySelector('main'),true);paint(document.querySelector('.close-rail'),true);
   apply();
   function set(k,user){
     choice=k;active=k==='auto'?browser():k;
     if(user){
       try{localStorage.setItem(bucket,k)}catch{}
       try{const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(history.state,'',u)}}catch{}
     }
     apply();onChange()
   }
   document.addEventListener('click',e=>{
     const b=e.target.closest('[data-lang],[data-switch]');if(!b)return;
     set(b.hasAttribute('data-switch')?t('en','zh'):b.dataset.lang,true);
   });
   window.addEventListener('languagechange',()=>{if(choice==='auto')set('auto',false)});
 }
 window.MFI={t,en,word,title,director,warning,synopsis,reason,mins,format,count,tags,words,paint,start,detect};
})();

;
// Keep the credits page independent of the recommendation engine and image packs.
(() => {
 'use strict';
 const I=window.MFI,words=I.words;
 // English titles indexed by the same numeric ID used in #film-N links.
 const titles=[
  "Heidi","The Secret Life of Walter Mitty","Soul","Little Forest: Summer / Autumn","My Neighbor Totoro","The Grand Budapest Hotel",
  "The Intouchables","WALL·E","Inside Out","Coco","The Truman Show","Inception",
  "Source Code","Amélie","Flipped","Zootopia","Fantastic Mr. Fox","5 Centimeters per Second",
  "Chungking Express","In the Mood for Love","Fallen Angels","A Better Tomorrow","Infernal Affairs","Kung Fu Hustle",
  "Shaolin Soccer","Happy Together","Police Story","The God of Cookery","The Mission","My Life as McDull",
  "A Simple Life","Comrades, Almost a Love Story","PTU","King of Comedy","2046","The Wandering Earth",
  "Hi, Mom","Ne Zha 2","Dying to Survive","Farewell My Concubine","The Road Home","Black Dog",
  "Crazy Stone","Myth of Love","Suzhou River","YOLO","Eat Drink Man Woman","Yi Yi",
  "The Wedding Banquet","Taipei Story","Millennium Mambo","Secret","The Garden of Words","Look Back",
  "The Cat Returns","Ocean Waves","Summer Ghost","Beyond the Infinite Two Minutes","Perfect Blue","Spirited Away",
  "Kiki's Delivery Service","Howl's Moving Castle","Your Name","Suzume","Perfect Days","Our Little Sister",
  "Shoplifters","Love Letter","Monster","Kokuho","Parasite","Decision to Leave",
  "Train to Busan","Memories of Murder","Extreme Job","Little Forest","No Other Choice","3 Idiots",
  "The Lunchbox","All We Imagine as Light","How to Make Millions Before Grandma Dies","Bad Genius","Interstellar","Arrival",
  "Dune: Part Two","The Martian","The Matrix","The Prestige","Knives Out","The Silence of the Lambs",
  "12 Angry Men","The Shawshank Redemption","Forrest Gump","Good Will Hunting","Dead Poets Society","The Godfather",
  "The Social Network","Whiplash","La La Land","Singin' in the Rain","Before Sunrise","Before Sunset",
  "About Time","Eternal Sunshine of the Spotless Mind","Little Miss Sunshine","The Devil Wears Prada","Barbie","The Lives of Others",
  "Cinema Paradiso","Life Is Beautiful","Run Lola Run","Flow","Toy Story","Up",
  "Ratatouille","Wallace & Gromit: Vengeance Most Fowl","Bao","Piper","The Wild Robot","Ernest & Celestine",
  "Days of Being Wild","As Tears Go By","Ashes of Time","The Grandmaster","The Eagle Shooting Heroes","Out of the Dark",
  "A Chinese Odyssey Part Two: Cinderella","Flirting Scholar","Fight Back to School","From Beijing with Love","Hail the Judge","CJ7",
  "God of Gamblers","Once a Thief","The Killer","Hard Boiled","Infernal Affairs II","Running Out of Time",
  "Breaking News","Exiled","Mad Detective","Sparrow","Election","Trivisa",
  "Cold War","Project Gutenberg","Shock Wave 2","Twilight of the Warriors: Walled In","Ip Man","Once Upon a Time in China",
  "Dragon Inn","A Chinese Ghost Story","Green Snake","Mr. Vampire","Project A","Drunken Master",
  "Enter the Dragon","An Autumn's Tale","Rouge","Center Stage","The Way We Are","Echoes of the Rainbow",
  "Love in a Puff","This Is Not What I Expected","A Guilty Conscience","In Broad Daylight","The Last Dance","Time Still Turns the Pages",
  "In the Heat of the Sun","Let the Bullets Fly","Devils on the Doorstep","The Sun Also Rises","To Live","Red Sorghum",
  "Raise the Red Lantern","The Story of Qiu Ju","Not One Less","Hero","House of Flying Daggers","Coming Home",
  "Cliff Walkers","Full River Red","Yellow Earth","Legend of the Demon Cat","Xiao Wu","Still Life",
  "Mountains May Depart","Ash Is Purest White","Spring in a Small Town","Street Angel","The Goddess","Kekexili: Mountain Patrol",
  "Born in China","Blind Shaft","Black Coal, Thin Ice","The Wild Goose Lake","The Coffin in the Mountain","The Dead End",
  "Better Days","Soul Mate","So Long, My Son","Return to Dust","Journey to the West","The Wandering Earth 2",
  "Moon Man","Crazy Racer","Goodbye Mr. Loser","Hello Mr. Billionaire","Pegasus","Pegasus 2",
  "Johnny Keep Walking!","Her Story","Detective Chinatown","Creation of the Gods I: Kingdom of Storms","Ne Zha","Monkey King: Hero Is Back",
  "Deep Sea","Big Fish & Begonia","Chang An","White Snake","I Am What I Am","A Brighter Summer Day",
  "Terrorizers","A City of Sadness","Dust in the Wind","The Assassin","The Great Buddha+","A Sun",
  "The Falls","Cape No. 7","You Are the Apple of My Eye","Our Times","Blue Gate Crossing","Hear Me",
  "Pushing Hands","Crouching Tiger, Hidden Dragon","No Puedo Vivir Sin Ti","The Pig, the Snake and the Pigeon","Marry My Dead Body","Dear Ex",
  "Nausicaä of the Valley of the Wind","Castle in the Sky","Grave of the Fireflies","Only Yesterday","Porco Rosso","Pom Poko",
  "Whisper of the Heart","Princess Mononoke","My Neighbors the Yamadas","Ponyo","Arrietty","From Up on Poppy Hill",
  "The Wind Rises","The Tale of the Princess Kaguya","When Marnie Was There","The Boy and the Heron","Weathering with You","The Girl Who Leapt Through Time",
  "Summer Wars","Wolf Children","Belle","Millennium Actress","Tokyo Godfathers","Paprika",
  "Akira","Ghost in the Shell","A Silent Voice","The First Slam Dunk","Blue Giant","The Anthem of the Heart",
  "Rashomon","Ikiru","Seven Samurai","Yojimbo","High and Low","Ran",
  "Tokyo Story","Good Morning","An Autumn Afternoon","Nobody Knows","Still Walking","Like Father, Like Son",
  "After the Storm","Departures","The Boy and the Beast","Drive My Car","Wheel of Fortune and Fantasy","Kamome Diner",
  "Swing Girls","Wood Job!","The Host","Mother","Snowpiercer","Okja",
  "Oldboy","The Handmaiden","Joint Security Area","Lady Vengeance","Burning","Poetry",
  "Oasis","The Wailing","The Chaser","New World","The Man from Nowhere","The Terror Live",
  "The Attorney","A Taxi Driver","Silenced","Hope","Miracle in Cell No. 7","Sunny",
  "Miss Granny","My Sassy Girl","The Classic","A Moment to Remember","Il Mare","Architecture 101",
  "The Beauty Inside","Along with the Gods: The Two Worlds","Exit","Veteran","Dangal","Taare Zameen Par",
  "PK","Secret Superstar","Bajrangi Bhaijaan","Andhadhun","Drishyam","Tumbbad",
  "Toilet: Ek Prem Katha","Pad Man","Queen","Zindagi Na Milegi Dobara","English Vinglish","Gully Boy",
  "RRR","Baahubali: The Beginning","Pather Panchali","Jai Bhim","A Separation","The Salesman",
  "About Elly","Children of Heaven","The Color of Paradise","Where Is the Friend's House?","Taste of Cherry","Close-Up",
  "Crazy Little Thing Called Love","Love of Siam","Hello Stranger","Shutter","Pee Mak","Ong-Bak: Muay Thai Warrior",
  "Uncle Boonmee Who Can Recall His Past Lives","Ilo Ilo","Wet Season","The Raid","The Raid 2","The Scent of Green Papaya",
  "The 400 Blows","Jules and Jim","Breathless","Band of Outsiders","Cléo from 5 to 7","Faces Places",
  "The Umbrellas of Cherbourg","The Young Girls of Rochefort","Playtime","Mon Oncle","The Red Balloon","Tales of the Night",
  "The Triplets of Belleville","The Illusionist","I Lost My Body","Persepolis","Portrait of a Lady on Fire","Petite Maman",
  "Anatomy of a Fall","The Chorus","A Very Long Engagement","Love Me If You Dare","The Lovers on the Bridge","The Green Ray",
  "A Summer's Tale","A Tale of Winter","Léon: The Professional","The Big Blue","Le Samouraï","The Wages of Fear",
  "The Big Restaurant","La Grande Vadrouille","March of the Penguins","Winged Migration","Oceans","Back to Burgundy",
  "The Taste of Things","The Count of Monte Cristo","Ruby & Quentin","A Fish Called Wanda","Lock, Stock and Two Smoking Barrels","Snatch",
  "Shaun of the Dead","Hot Fuzz","The World's End","Trainspotting","Slumdog Millionaire","Love Actually",
  "Notting Hill","Four Weddings and a Funeral","Pride & Prejudice","Atonement","The King's Speech","Billy Elliot",
  "Paddington","Paddington 2","Shaun the Sheep Movie","The Wrong Trousers","A Close Shave","The Snowman",
  "Aftersun","I, Daniel Blake","Sorry We Missed You","The Unlikely Pilgrimage of Harold Fry","Once","Sing Street",
  "Song of the Sea","Wolfwalkers","The Secret of Kells","Bicycle Thieves","8½","La Dolce Vita",
  "La Strada","Malèna","The Legend of 1900","The Best Offer","Perfect Strangers","The Great Beauty",
  "A Fistful of Dollars","The Good, the Bad and the Ugly","The Invisible Guest","Mirage","REC","The Platform",
  "All About My Mother","Volver","Pain and Glory","Good Bye, Lenin!","Wings of Desire","The Wave",
  "Metropolis","M","Another Round","The Hunt","The Worst Person in the World","Sentimental Value",
  "Fallen Leaves","The Seventh Seal","Wild Strawberries","A Man Called Ove","Cold War (2018)","Ida",
  "Daisies","Stalker","Solaris","Close","Robot Dreams","Wild Tales",
  "The Secret in Their Eyes","City of God","Central Station","I'm Still Here","Roma","Pan's Labyrinth",
  "Black Girl","Timbuktu","Atlantics","Mary and Max","Memoir of a Snail","Hunt for the Wilderpeople",
  "Titanic","The Dark Knight","The Lord of the Rings: The Fellowship of the Ring","The Lord of the Rings: The Two Towers","The Lord of the Rings: The Return of the King","Harry Potter and the Philosopher's Stone",
  "Harry Potter and the Chamber of Secrets","Harry Potter and the Prisoner of Azkaban","Harry Potter and the Goblet of Fire","Harry Potter and the Order of the Phoenix","Harry Potter and the Half-Blood Prince","Harry Potter and the Deathly Hallows Part 1",
  "Harry Potter and the Deathly Hallows Part 2","Oppenheimer","Memento","Tenet","Dunkirk","Dune",
  "Blade Runner","Blade Runner 2049","2001: A Space Odyssey","Her","Coherence","Back to the Future",
  "Groundhog Day","Ready Player One","Jurassic Park","E.T. the Extra-Terrestrial","Avatar","Avatar: The Way of Water",
  "Star Wars","The Empire Strikes Back","Alien","Terminator 2: Judgment Day","Edge of Tomorrow","Gravity",
  "Everything Everywhere All at Once","Iron Man","The Avengers","Avengers: Infinity War","Avengers: Endgame","Guardians of the Galaxy",
  "Spider-Man: Into the Spider-Verse","Spider-Man: Across the Spider-Verse","Pirates of the Caribbean: The Curse of the Black Pearl","Mad Max: Fury Road","Top Gun: Maverick","Mission: Impossible – Fallout",
  "Furious 7","John Wick","Pulp Fiction","Django Unchained","Inglourious Basterds","The Godfather Part II",
  "Goodfellas","The Wolf of Wall Street","Shutter Island","Seven","Fight Club","Gone Girl",
  "Catch Me If You Can","No Country for Old Men","Fargo","Rear Window","Psycho","Vertigo",
  "The Shining","Get Out","A Quiet Place","The Sixth Sense","Schindler's List","Saving Private Ryan",
  "One Flew Over the Cuckoo's Nest","The Green Mile","The Pursuit of Happyness","A Beautiful Mind","The Curious Case of Benjamin Button","Manchester by the Sea",
  "Green Book","Cast Away","Life of Pi","King Richard","Moneyball","Ford v Ferrari",
  "Hidden Figures","Spotlight","Free Solo","Modern Times","City Lights","Roman Holiday",
  "Casablanca","The Apartment","Some Like It Hot","When Harry Met Sally...","The Notebook","500 Days of Summer",
  "Before Midnight","Lost in Translation","Brokeback Mountain","Moonlight","Little Women","Lady Bird",
  "The Intern","Chef","The Sound of Music","The Greatest Showman","The Kid","Inside Out 2",
  "Toy Story 3","Monsters, Inc.","Finding Nemo","The Incredibles","Luca","Turning Red",
  "The Lion King","Frozen","Big Hero 6","How to Train Your Dragon","Kung Fu Panda","The Croods",
  "Gattaca","Contact","Minority Report","A.I. Artificial Intelligence","Moon","The Thirteenth Floor","12 Monkeys","Donnie Darko","Home Alone","The Parent Trap","Jumanji","Beauty and the Beast","A Bug's Life","Edward Scissorhands","The Princess Bride","The Terminal","Into the Wild","Moonrise Kingdom","Office Space","Men in Black","Scott Pilgrim vs. the World","Coach Carter","Being John Malkovich","The Life Aquatic with Steve Zissou",
  "It's a Wonderful Life","The Pianist","The Departed","The Usual Suspects","Amadeus","The Dark Knight Rises","Apocalypse Now","Heat","Lawrence of Arabia","Braveheart","Incendies","Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb","Die Hard","Klaus","Prisoners","Batman Begins","1917","Spider-Man: No Way Home","Hacksaw Ridge","Rush","12 Years a Slave","Logan","Rocky","Warrior","Million Dollar Baby","The Imitation Game","CODA","The Nightmare Before Christmas","Shrek","The Holdovers","Almost Famous","Bohemian Rhapsody","Mulholland Drive","Children of Men","How to Train Your Dragon 2","Coraline","The Big Short","The Gentlemen","The Batman","The Hobbit: An Unexpected Journey","The Last Samurai","All Quiet on the Western Front","Argo","The Goonies","Sound of Metal","Zodiac","Wind River","Sense and Sensibility","Once Upon a Time in... Hollywood","Gifted","Joyeux Noel","Godzilla Minus One","A Star Is Born","Close Encounters of the Third Kind","F1: The Movie","Creed","The Blind Side","Ice Age","The Fabelmans","Les Misérables","Moulin Rouge!","tick, tick... BOOM!","Nobody","Shrek 2","KPop Demon Hunters","Crazy, Stupid, Love.","Spider-Man: Homecoming","Spider-Man","A League of Their Own","Air","X-Men: First Class","X-Men","Shang-Chi and the Legend of the Ten Rings","Zootopia 2","Cars","Kingdom of Heaven","The Lighthouse","Hereditary","It","Youth","Elvis","Sing 2","Avengers: Age of Ultron","Rocky II","Southpaw","Eye in the Sky","The Hunger Games","Rise of the Guardians","Avatar: Fire and Ash","School of Rock","8 Mile","Unbroken","Thunderbolts*","Elf","Arthur Christmas","Sing","Nosferatu","The Menu","Midsommar","Pitch Perfect","Dirty Dancing","Chariots of Fire","The Holiday","Constantine","Heretic","The Witch","Oblivion","Meet the Parents","Civil War","Jumanji: Welcome to the Jungle","Home Alone 2: Lost in New York","The Family Man","Ready or Not","Captain America: The First Avenger","Doctor Strange in the Multiverse of Madness","Annihilation","Yesterday","Enemy","While You Were Sleeping","Mickey 17","Police Story 3: Supercop","Dreams","Iron Monkey","Bullet in the Head","A Chinese Odyssey: Part One - Pandora's Box","Rumble in the Bronx","New Police Story","Red Cliff","Fashion","Motorway","The Way Home","Lagaan: Once Upon a Time in India","Lakshya","Jab We Met","The Eel","The Hidden Fortress","Sanjuro","I Saw the Devil","One Piece Film: Z","Jolly LLB","The Age of Shadows","Kaabil","Main Hoon Na","The Blue Kite"
 ];
 Object.assign(words,{加拿大:"Canada",
   返回幕间片库:'Back to Moodframe',片目与素材来源:'Film and artwork credits',来源索引:'Credit sections',
   华语:'Chinese',日韩:'Japan & Korea',亚洲其他地区:'Other Asia',其他地区:'World',视听素材:'Credits',
   华语电影:'Chinese cinema',日本与韩国:'Japan and South Korea',原片库:'Original catalogue',
   海报:'Poster',香港片源:'HK options',影片资料:'Film information',海报来源:'Poster source',
   'Wikipedia 海报档案':'Wikipedia poster archive','JustWatch 香港':'JustWatch Hong Kong',
   暂未核实:'Unverified',釜山影展:'Busan IFF','釜山国际电影节 2023':'Busan International Film Festival 2023',
   平遥影展:'Pingyao IFF','平遥国际电影展 2017':'Pingyao International Film Festival 2017',
   國家電影及視聽文化中心:'Taiwan Film and Audiovisual Institute',戛纳电影节:'Festival de Cannes',
   '松竹 Cinema Plus':'Shochiku Cinema Plus',预告与观影平台:'Trailers and streaming services',
   放映室与专题封面:'Cinema scenes, artwork and sound',选片模型:'How we recommend films',
   回到顶部:'Back to top',返回片库:'Back to the library'
 });
 const english=key=>Object.hasOwn(words,key)?words[key]:key;
 const part=s=>english(s).replaceAll('串流','Stream').replaceAll('租借','Rent').replaceAll('购买','Buy')
   .replaceAll('（',' (').replaceAll('）',')').replaceAll('、',', ');
 for(const count of document.querySelectorAll('#sourcebook h2 span')){
   const key=count.textContent;words[key]=parseInt(key,10)+' films';
 }
 for(const row of document.querySelectorAll('#sourcebook li[id^="film-"]')){
   const title=row.querySelector('strong').textContent,meta=row.querySelector('small').textContent;
   words[title]=titles[Number(row.id.slice(5))]||title;
   words[meta]=meta.split(' · ').map(english).join(' · ').replace(' 分钟',' min');
   // Localise role descriptions while keeping the publishers’ own channel names.
   for(const link of row.querySelectorAll('a')){
     for(const key of [link.title,link.getAttribute('aria-label')]){
       if(key)words[key]=key.split(' · ').map(part).join(' · ');
     }
   }
 }
 function refresh(){
   document.title=I.t('幕间 Moodframe · 片目与素材来源','Moodframe · Film and artwork credits');
   for(const link of document.querySelectorAll('#sourcebook a[href^="index.html"]')){
     link.href='index.html?lang='+I.t('zh','en')+'#archive';
   }
 }
 I.start(refresh);
 refresh();
})();
