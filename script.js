var API_URL = "https://6a0b832b5aa893e1015a51b0.mockapi.io";

var books = [];
var cart  = [];

var searchInput    = document.getElementById("search-input");
var categorySelect = document.getElementById("category-select");
var sortSelect     = document.getElementById("sorting-select");
var sliderMin      = document.getElementById("price-slider-min");
var sliderMax      = document.getElementById("price-slider-max");
var priceMinVal    = document.getElementById("price-min-val");
var priceMaxVal    = document.getElementById("price-max-val");
var rangeFill      = document.getElementById("range-fill");

var FALLBACK_OFFERS = [
  { id:"1",  name:"Майстер і Маргарита",               author:"Михайло Булгаков",        genre:"Класика",    price:320, popularity:0, description:"Містичний роман про диявола, який відвідує Москву, переплетений із трагічною любовною історією." },
  { id:"2",  name:"Гаррі Поттер і філософський камінь",author:"Дж. К. Роулінг",          genre:"Фентезі",    price:450, popularity:0, description:"Хлопчик-сирота дізнається, що він чарівник, і вступає до школи магії Гоґвортс." },
  { id:"3",  name:"1984",                               author:"Джордж Орвелл",           genre:"Антиутопія", price:280, popularity:0, description:"Тоталітарне суспільство майбутнього, де Великий Брат стежить за кожним кроком громадян." },
  { id:"4",  name:"Злочин і кара",                      author:"Федір Достоєвський",      genre:"Класика",    price:310, popularity:0, description:"Студент вирішує вбити лихварку заради «вищої мети» та зіштовхується з муками совісті." },
  { id:"5",  name:"Маленький принц",                    author:"Антуан де Сент-Екзюпері",genre:"Казка",      price:195, popularity:0, description:"Філософська казка про маленького принца, який мандрує планетами і пізнає людські цінності." },
  { id:"6",  name:"Тіні забутих предків",               author:"Михайло Коцюбинський",    genre:"Класика",    price:220, popularity:0, description:"Трагічна любовна історія на фоні гуцульських традицій і карпатської природи." },
  { id:"7",  name:"Голодні ігри",                       author:"Сюзанна Коллінз",         genre:"Антиутопія", price:390, popularity:0, description:"У постапокаліптичному світі підлітки щороку беруть участь у смертоносних іграх на виживання." },
  { id:"8",  name:"Кобзар",                             author:"Тарас Шевченко",          genre:"Поезія",     price:150, popularity:0, description:"Збірка поетичних творів, що стала символом українського національного духу та свободи." },
  { id:"9",  name:"Дюна",                               author:"Френк Герберт",           genre:"Фантастика", price:520, popularity:0, description:"Епічна науково-фантастична сага про планету-пустелю Арракіс та боротьбу за владу над всесвітом." },
  { id:"10", name:"Той, хто пройшов крізь вогонь",      author:"Марк Леві",              genre:"Романтика",  price:340, popularity:0, description:"Зворушлива романтична історія про кохання, що долає кордони часу і простору." },
  { id:"11", name:"Атлант розправив плечі",             author:"Айн Ренд",               genre:"Філософія",  price:680, popularity:0, description:"Масштабний роман про індивідуалізм, свободу і значення людського розуму в суспільстві." },
  { id:"12", name:"Заповіт",                            author:"Джон Ґрішем",            genre:"Детектив",   price:360, popularity:0, description:"Юридичний трилер про боротьбу за спадщину мільярдера серед тропічних джунглів Бразилії." },
  { id:"13", name:"Сапієнс",                            author:"Юваль Ной Харарі",       genre:"Нон-фікшн",  price:495, popularity:0, description:"Захоплива розповідь про історію людства від кам'яного віку до сучасної епохи." },
  { id:"14", name:"Мартін Іден",                        author:"Джек Лондон",            genre:"Класика",    price:265, popularity:0, description:"Автобіографічний роман про моряка, який прагне стати письменником і здобути суспільне визнання." },
  { id:"15", name:"Воно",                               author:"Стівен Кінг",            genre:"Жахи",       price:580, popularity:0, description:"Група дітей протистоїть древньому злу, що мешкає в каналізації маленького містечка Деррі." },
  { id:"16", name:"П'ять мов кохання",                  author:"Гері Чепмен",            genre:"Психологія", price:285, popularity:0, description:"Практичний посібник про те, як правильно виражати і отримувати любов у стосунках." },
  { id:"17", name:"Острів скарбів",                     author:"Роберт Льюїс Стівенсон", genre:"Пригоди",    price:230, popularity:0, description:"Класична пригодницька повість про пошук скарбу піратів на таємничому острові." },
  { id:"18", name:"Собор Паризької Богоматері",         author:"Віктор Гюго",            genre:"Класика",    price:295, popularity:0, description:"Романтична трагедія про горбань Квазімодо і циганку Есмеральду на тлі середньовічного Парижа." },
  { id:"19", name:"Думай і багатій",                    author:"Наполеон Гілл",          genre:"Психологія", price:320, popularity:0, description:"Культова книга про принципи успіху та формування мислення переможця." },
  { id:"20", name:"Ворона",                             author:"Василь Шкляр",           genre:"Детектив",   price:370, popularity:0, description:"Гостросюжетний детектив з елементами трилера про розслідування серійних вбивств в Україні." }
];

var FALLBACK_NEWS = [
  { id:"1",  date:"2025-07-15T10:30", status:"critical",  title:"🔥 Грандіозний розпродаж — до -40%!",     body:"З 15 по 22 липня діє найбільша літня знижка в історії LibroShop. Знижки до 40% на понад 200 позицій у категоріях «Класика», «Фантастика» та «Психологія». Не пропустіть!", popularity:0 },
  { id:"2",  date:"2025-07-10T09:00", status:"important", title:"📦 Безкоштовна доставка від 500 грн",      body:"Починаючи з 10 липня запроваджено безкоштовну доставку для замовлень на суму від 500 грн по всій Україні через Нову Пошту та Укрпошту.", popularity:0 },
  { id:"3",  date:"2025-07-05T14:15", status:"normal",    title:"Нові надходження: серпнева колекція",      body:"До каталогу додано 35 нових назв у жанрах «Нон-фікшн», «Детектив» та «Пригоди».", popularity:0 },
  { id:"4",  date:"2025-06-28T11:45", status:"normal",    title:"Оновлення програми лояльності",            body:"Тепер за кожну покупку нараховується 5% бонусними балами замість 3%.", popularity:0 },
  { id:"5",  date:"2025-06-20T08:00", status:"important", title:"⚡ Технічні роботи 22 червня",             body:"22 червня з 02:00 до 06:00 сайт буде недоступний у зв'язку з плановим технічним обслуговуванням серверів.", popularity:0 },
  { id:"6",  date:"2025-06-12T16:20", status:"normal",    title:"Відкрито пункт самовивозу у Львові",       body:"Мешканці Львова можуть забирати замовлення на вул. Личаківській, 45. Режим роботи: пн–сб 10:00–20:00.", popularity:0 },
  { id:"7",  date:"2025-06-01T12:00", status:"normal",    title:"LibroShop тепер у Telegram",              body:"Підпишіться на @LibroShopUA — вже понад 10 000 підписників!", popularity:0 },
  { id:"8",  date:"2025-05-20T09:30", status:"important", title:"🎁 Подарункові сертифікати",               body:"Електронні сертифікати номіналом 200, 500 та 1000 грн. Ідеальний подарунок для книголюба!", popularity:0 },
  { id:"9",  date:"2025-05-10T15:00", status:"normal",    title:"Розширення каталогу аудіокниг",            body:"До розділу «Аудіокниги» додано понад 80 нових позицій від провідних видавництв.", popularity:0 },
  { id:"10", date:"2025-04-28T11:00", status:"critical",  title:"🏆 LibroShop — краща книгарня 2025!",      body:"LibroShop визнано найкращим онлайн-книжковим магазином України 2025 року.", popularity:0 },
  { id:"11", date:"2025-04-15T10:00", status:"normal",    title:"Нова партнерська програма",                body:"Отримуйте до 12% комісії з кожного залученого замовлення. Деталі — в особистому кабінеті.", popularity:0 },
  { id:"12", date:"2025-03-30T14:30", status:"normal",    title:"Весняний книжковий фестиваль",             body:"З 1 по 7 квітня — спеціальні ціни, авторські підписи та розіграші серед покупців.", popularity:0 }
];

var FALLBACK_ADS = [
  { id:"1", title:"📚 Класика зі знижкою -30%",    subtitle:"Тільки цього тижня!",                         cta:"Переглянути класику",  genre:"класика",  active:true,  popularity:0 },
  { id:"2", title:"🧙 Фентезі-новинки вже у нас!", subtitle:"Нові світи чекають тебе.",                    cta:"До фентезі",           genre:"фентезі",  active:false, popularity:0 },
  { id:"3", title:"🔍 Топ детективів місяця",      subtitle:"Захоплюючі сюжети, від яких не відірватись.", cta:"Дивитись детективи",  genre:"детектив", active:false, popularity:0 }
];

var FALLBACK_ADMIN = {
  id:"1", username:"admin", firstname:"Адміністратор", lastname:"",
  email:"admin@libroshop.ua", phone:"", password:"Admin123",
  role:"admin", orders:[]
};

var currentUser     = null;
var currentNewsData = [];
var popularityChart = null;
var mainChart       = null;
var currentChartType = "pie";

function updateRangeFill() {
  var min = parseInt(sliderMin.value), max = parseInt(sliderMax.value), total = parseInt(sliderMax.max);
  rangeFill.style.left  = (min / total * 100) + "%";
  rangeFill.style.width = ((max - min) / total * 100) + "%";
  priceMinVal.textContent = min;
  priceMaxVal.textContent = max;
}
sliderMin.addEventListener("input", function() {
  if (Number(sliderMin.value) > Number(sliderMax.value)) sliderMin.value = sliderMax.value;
  updateRangeFill(); loadBooks();
});
sliderMax.addEventListener("input", function() {
  if (Number(sliderMax.value) < Number(sliderMin.value)) sliderMax.value = sliderMin.value;
  updateRangeFill(); loadBooks();
});
function initPriceSlider() {
  if (!books.length) return;
  var minP = books[0].price, maxP = books[0].price;
  for (var i = 0; i < books.length; i++) {
    if (books[i].price < minP) minP = books[i].price;
    if (books[i].price > maxP) maxP = books[i].price;
  }
  sliderMin.min = minP; sliderMin.max = maxP; sliderMin.step = 10; sliderMin.value = minP;
  sliderMax.min = minP; sliderMax.max = maxP; sliderMax.step = 10; sliderMax.value = maxP;
  updateRangeFill();
}
function buildGenreOptions() {
  var genres = [];
  for (var i = 0; i < books.length; i++) {
    var g = books[i].genre, found = false;
    for (var j = 0; j < genres.length; j++) if (genres[j] === g) { found = true; break; }
    if (!found && g) genres.push(g);
  }
  genres.sort();
  categorySelect.innerHTML = '<option value="all">Усі жанри</option>';
  for (var k = 0; k < genres.length; k++) {
    var opt = document.createElement("option");
    opt.value = genres[k].toLowerCase(); opt.textContent = genres[k];
    categorySelect.appendChild(opt);
  }
}

function findCartItem(bookId) { for (var i=0;i<cart.length;i++) if(cart[i].id===bookId) return cart[i]; return null; }
function isInCart(bookId) { return !!findCartItem(bookId); }

function addToCart(bookId) {
  var book = null;
  for (var i = 0; i < books.length; i++) if (books[i].id === bookId) { book = books[i]; break; }
  if (!book) return false;
  var ex = findCartItem(bookId);
  if (ex) { ex.qty++; showToast("Кількість «"+book.name+"» збільшено до "+ex.qty); }
  else { cart.push({ id:bookId, name:book.name, price:book.price, qty:1 }); showToast("«"+book.name+"» додано до кошика 🛒"); }
  increasePopularity("offers", bookId, book.popularity || 0);
  updateCartUI(); updateCharts(); return true;
}
function removeFromCart(bookId) {
  cart = cart.filter(function(c){ return c.id !== bookId; });
  updateCartUI(); loadBooks(); updateCharts();
}

async function increasePopularity(collection, id, current) {
  var newVal = (current || 0) + 1;
  try {
    await fetch(API_URL + "/" + collection + "/" + id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ popularity: newVal })
    });
  } catch(e) {}
  /* оновлюємо локально */
  if (collection === "offers") {
    for (var i=0;i<books.length;i++) if (books[i].id==id) { books[i].popularity=newVal; break; }
    if (isAdmin()) renderPopularityChart();
  }
}

async function fetchOffers() {
  try {
    var res  = await fetch(API_URL + "/offers");
    if (!res.ok) throw new Error();
    var data = await res.json();
    books = data && data.length ? data : FALLBACK_OFFERS;
  } catch(e) {
    console.warn("Сервер недоступний (offers)"); books = FALLBACK_OFFERS;
  }
  initPriceSlider(); buildGenreOptions(); loadBooks(); updateAdminUI();
}

async function addBook(newBook) {
  if (!isAdmin()) { showToast("❌ Доступ заборонено!"); return; }
  try {
    var res     = await fetch(API_URL + "/offers", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.assign({ popularity:0 }, newBook))
    });
    var created = await res.json(); 
    books.push(created);
    initPriceSlider(); buildGenreOptions(); loadBooks();
    showToast("✅ Книгу «"+created.name+"» додано!");
    renderPopularityChart();
  } catch(e) { showToast("❌ Помилка при додаванні."); }
}

async function updateBook(id, data) {
  if (!isAdmin()) { showToast("❌ Доступ заборонено!"); return; }
  try {
    var res     = await fetch(API_URL + "/offers/" + id, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    var updated = await res.json();
    for (var i=0;i<books.length;i++) if(books[i].id==id){books[i]=updated;break;}
    initPriceSlider(); buildGenreOptions(); loadBooks();
    showToast("✅ Книгу «"+updated.name+"» оновлено!");
  } catch(e) { showToast("❌ Помилка при оновленні."); }
}

async function deleteBook(id) {
  if (!isAdmin()) { showToast("❌ Доступ заборонено!"); return; }
  try {
    await fetch(API_URL + "/offers/" + id, { method: "DELETE" });
    books = books.filter(function(b){ return b.id != id; });
    removeFromCart(String(id));
    initPriceSlider(); buildGenreOptions(); loadBooks();
    showToast("🗑 Книгу видалено.");
    renderPopularityChart();
  } catch(e) { showToast("❌ Помилка при видаленні."); }
}

async function fetchNews() {
  try {
    var res  = await fetch(API_URL + "/news");
    if (!res.ok) throw new Error();
    var data = await res.json(); /* парсимо JSON */
    currentNewsData = data && data.length ? data : FALLBACK_NEWS;
  } catch(e) {
    console.warn("Сервер недоступний (news)"); currentNewsData = FALLBACK_NEWS;
  }
  buildNews(currentNewsData, false);
  /* Ховаємо "Завантажити ще" — всі новини вже у сервері */
  var loadMoreBtn = document.getElementById("load-more-news");
  if (loadMoreBtn) loadMoreBtn.style.display = "none";
}

async function fetchAds() {
  var ads = [];
  try {
    var res  = await fetch(API_URL + "/ads");
    if (!res.ok) throw new Error();
    ads = await res.json();
    if (!ads || !ads.length) ads = FALLBACK_ADS;
  } catch(e) { ads = FALLBACK_ADS; }

  var active = null;
  for (var i=0;i<ads.length;i++) if(ads[i].active){ active=ads[i]; break; }
  if (!active && ads.length) active = ads[0];
  if (active) applyAdToModal(active);
}

function applyAdToModal(ad) {
  var t = document.getElementById("ad-title");
  var s = document.getElementById("ad-subtitle");
  var c = document.getElementById("ad-cta");
  if (t) t.textContent = ad.title    || "";
  if (s) s.textContent = ad.subtitle || "";
  if (c) { c.textContent = ad.cta || "Переглянути"; c.dataset.adGenre = ad.genre || ""; }
  if (ad.id) {
    var ctaEl = document.getElementById("ad-cta");
    if (ctaEl) ctaEl.addEventListener("click", function() {
      increasePopularity("ads", ad.id, ad.popularity || 0);
    }, { once: true });
  }
}

async function initUsers() {
  try {
    var res   = await fetch(API_URL + "/users");
    if (!res.ok) throw new Error();
    var users = await res.json();
    /* якщо адміна немає — створюємо */
    var adminExists = users.some(function(u){ return u.role === "admin"; });
    if (!adminExists) {
      await fetch(API_URL + "/users", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(FALLBACK_ADMIN)
      });
    }
    localStorage.removeItem("ls_users"); 
  } catch(e) {
    var lsUsers = JSON.parse(localStorage.getItem("ls_users") || "[]");
    if (!lsUsers.some(function(u){ return u.role === "admin"; })) {
      lsUsers.unshift(FALLBACK_ADMIN);
      localStorage.setItem("ls_users", JSON.stringify(lsUsers));
    }
  }
}

async function findUser(username, password) {
  try {
    var res   = await fetch(API_URL + "/users?username=" + encodeURIComponent(username));
    var users = await res.json(); /* парсимо масив */
    for (var i=0;i<users.length;i++)
      if (users[i].username.toLowerCase()===username.toLowerCase() && users[i].password===password)
        return users[i];
    return null;
  } catch(e) {
    var lsUsers = JSON.parse(localStorage.getItem("ls_users") || JSON.stringify([FALLBACK_ADMIN]));
    for (var j=0;j<lsUsers.length;j++)
      if (lsUsers[j].username.toLowerCase()===username.toLowerCase() && lsUsers[j].password===password)
        return lsUsers[j];
    return null;
  }
}

async function registerUser(userData) {
  try {
    var res  = await fetch(API_URL + "/users", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.assign({ role:"user", orders:[] }, userData))
    });
    return await res.json();
  } catch(e) {
    var lsUsers = JSON.parse(localStorage.getItem("ls_users") || "[]");
    var newUser = Object.assign({ id:String(Date.now()), role:"user", orders:[] }, userData);
    lsUsers.push(newUser);
    localStorage.setItem("ls_users", JSON.stringify(lsUsers));
    return newUser;
  }
}

async function isUsernameTaken(username) {
  try {
    var res   = await fetch(API_URL + "/users?username=" + encodeURIComponent(username));
    var users = await res.json();
    return users.length > 0;
  } catch(e) {
    var lsUsers = JSON.parse(localStorage.getItem("ls_users") || "[]");
    return lsUsers.some(function(u){ return u.username.toLowerCase()===username.toLowerCase(); });
  }
}

async function updateUserProfile(userId, fields) {
  try {
    var res = await fetch(API_URL + "/users/" + userId, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields)
    });
    return await res.json();
  } catch(e) { console.warn("Помилка оновлення профілю"); return null; }
}

function isAdmin() { return currentUser && currentUser.role === "admin"; }

function updateAdminUI() {
  var adminBtns = document.querySelectorAll(".admin-only");
  for (var i=0;i<adminBtns.length;i++) adminBtns[i].style.display = isAdmin() ? "block" : "none";
  var addBtn = document.getElementById("add-book-btn");
  if (addBtn) addBtn.style.display = isAdmin() ? "inline-flex" : "none";
  /* Додатково*: діаграма популярності тільки для адміна */
  var popSec = document.getElementById("popularity-section");
  if (popSec) popSec.style.display = isAdmin() ? "block" : "none";
  if (isAdmin()) renderPopularityChart();
}

function renderPopularityChart() {
  var canvas = document.getElementById("popularity-chart");
  if (!canvas) return;
  var sorted = books.slice().sort(function(a,b){ return (b.popularity||0)-(a.popularity||0); });
  var top    = sorted.slice(0,10).filter(function(b){ return (b.popularity||0)>0; });
  var ctx    = canvas.getContext("2d");
  if (popularityChart) { popularityChart.destroy(); popularityChart = null; }
  if (!top.length) {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.font="15px sans-serif"; ctx.fillStyle="#aaa"; ctx.textAlign="center";
    ctx.fillText("Поки немає даних про популярність",canvas.width/2,canvas.height/2);
    return;
  }
  popularityChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: top.map(function(b){ return b.name.length>18?b.name.substring(0,16)+"…":b.name; }),
      datasets: [{ label:"Разів обрано", data: top.map(function(b){ return b.popularity||0; }),
        backgroundColor:["#e67e22","#3498db","#27ae60","#e74c3c","#9b59b6","#1abc9c","#f39c12","#2c3e50","#e91e63","#00bcd4"],
        borderRadius:8, borderSkipped:false }]
    },
    options: {
      responsive:true,
      plugins: {
        legend:{display:false},
        title:{ display:true, text:"🔥 Популярність книг (к-сть вибору)", font:{size:14}, color:"#1e2d3d" },
        tooltip:{ callbacks:{ label:function(c){ return " "+c.parsed.y+" разів"; } } }
      },
      scales: {
        y:{ beginAtZero:true, ticks:{stepSize:1,color:"#7f8c8d"}, grid:{color:"#dde4ec"} },
        x:{ ticks:{color:"#1e2d3d",font:{size:11}}, grid:{display:false} }
      }
    }
  });
}

function openAddBookModal(existingBook) {
  if (!isAdmin()) { showToast("❌ Доступ заборонено!"); return; }
  var old = document.getElementById("admin-book-modal"); if (old) old.remove();
  var isEdit = !!existingBook, b = existingBook || {};
  var modal = document.createElement("div");
  modal.id = "admin-book-modal";
  modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:center;justify-content:center;";
  modal.innerHTML =
    '<div style="background:#fff;border-radius:14px;padding:32px 28px;width:min(520px,96vw);max-height:90vh;overflow-y:auto;position:relative;">' +
      '<button id="abm-close" style="position:absolute;top:12px;right:16px;font-size:22px;background:none;border:none;cursor:pointer;">✕</button>' +
      '<h2 style="margin:0 0 20px;font-size:1.3rem;">'+(isEdit?"✏️ Редагувати книгу":"➕ Додати книгу")+'</h2>' +
      '<label style="display:block;margin-bottom:4px;font-size:.85rem;color:#555;">Назва *</label>' +
      '<input id="abm-name"   value="'+(b.name||"")+'"   placeholder="Назва"  style="width:100%;padding:9px 12px;border:1px solid #ccc;border-radius:8px;margin-bottom:12px;box-sizing:border-box;">' +
      '<label style="display:block;margin-bottom:4px;font-size:.85rem;color:#555;">Автор *</label>' +
      '<input id="abm-author" value="'+(b.author||"")+'" placeholder="Автор"  style="width:100%;padding:9px 12px;border:1px solid #ccc;border-radius:8px;margin-bottom:12px;box-sizing:border-box;">' +
      '<label style="display:block;margin-bottom:4px;font-size:.85rem;color:#555;">Жанр *</label>' +
      '<input id="abm-genre"  value="'+(b.genre||"")+'"  placeholder="Жанр"   style="width:100%;padding:9px 12px;border:1px solid #ccc;border-radius:8px;margin-bottom:12px;box-sizing:border-box;">' +
      '<label style="display:block;margin-bottom:4px;font-size:.85rem;color:#555;">Ціна (грн) *</label>' +
      '<input id="abm-price" type="number" value="'+(b.price||"")+'" placeholder="Ціна" min="0" style="width:100%;padding:9px 12px;border:1px solid #ccc;border-radius:8px;margin-bottom:12px;box-sizing:border-box;">' +
      '<label style="display:block;margin-bottom:4px;font-size:.85rem;color:#555;">Опис</label>' +
      '<textarea id="abm-desc" rows="3" style="width:100%;padding:9px 12px;border:1px solid #ccc;border-radius:8px;margin-bottom:18px;box-sizing:border-box;resize:vertical;">'+(b.description||"")+'</textarea>' +
      '<div id="abm-error" style="color:#e74c3c;font-size:.85rem;margin-bottom:10px;display:none;"></div>' +
      '<button id="abm-save" style="width:100%;padding:12px;background:#e67e22;color:#fff;border:none;border-radius:9px;font-size:1rem;cursor:pointer;">'+(isEdit?"💾 Зберегти зміни":"✅ Додати книгу")+'</button>' +
    '</div>';
  document.body.appendChild(modal);
  document.getElementById("abm-close").addEventListener("click", function(){ modal.remove(); });
  modal.addEventListener("click", function(e){ if(e.target===modal) modal.remove(); });
  document.getElementById("abm-save").addEventListener("click", async function() {
    var name=document.getElementById("abm-name").value.trim(),
        author=document.getElementById("abm-author").value.trim(),
        genre=document.getElementById("abm-genre").value.trim(),
        price=parseFloat(document.getElementById("abm-price").value),
        desc=document.getElementById("abm-desc").value.trim(),
        errBox=document.getElementById("abm-error");
    if (!name||!author||!genre||isNaN(price)||price<0) {
      errBox.textContent="Заповніть усі обов'язкові поля коректно."; errBox.style.display="block"; return;
    }
    errBox.style.display="none";
    modal.remove();
    var bd={ name:name,author:author,genre:genre,price:price,description:desc };
    if (isEdit) await updateBook(b.id, Object.assign({},b,bd));
    else        await addBook(bd);
  });
}

function loadBooks() {
  var cc = document.getElementById("cards"); cc.innerHTML = "";
  var minP=Number(sliderMin.value), maxP=Number(sliderMax.value),
      sv=searchInput.value.toLowerCase().trim(), cat=categorySelect.value, sort=sortSelect.value;
  var filtered=[];
  for (var i=0;i<books.length;i++) {
    var b=books[i];
    if (((sv==="")||(b.name.toLowerCase().includes(sv)||b.author.toLowerCase().includes(sv)||b.description.toLowerCase().includes(sv)))
        && (cat==="all"||b.genre.toLowerCase()===cat)
        && (b.price>=minP&&b.price<=maxP)) filtered.push(b);
  }
  if (sort==="asc")     filtered.sort(function(a,b){return a.price-b.price;});
  else if(sort==="desc")filtered.sort(function(a,b){return b.price-a.price;});
  else if(sort==="name")filtered.sort(function(a,b){return a.name.localeCompare(b.name,"uk");});
  else if(sort==="popular")filtered.sort(function(a,b){return (b.popularity||0)-(a.popularity||0);});
  if (!filtered.length) {
    cc.innerHTML='<div class="empty-state"><span class="empty-icon">🔍</span><p>Книги не знайдено.<br>Спробуйте змінити фільтри.</p></div>'; return;
  }
  for (var j=0;j<filtered.length;j++) {
    var bk=filtered[j], inCart=isInCart(bk.id), ci=findCartItem(bk.id);
    var adminCtrl="";
    if (isAdmin()) adminCtrl=
      '<div class="admin-card-controls admin-only" style="display:flex;gap:6px;margin-top:8px;">' +
        '<button class="btn-edit-book"   data-id="'+bk.id+'" style="flex:1;padding:6px;background:#3498db;color:#fff;border:none;border-radius:7px;cursor:pointer;font-size:.8rem;">✏️ Редагувати</button>' +
        '<button class="btn-delete-book" data-id="'+bk.id+'" style="flex:1;padding:6px;background:#e74c3c;color:#fff;border:none;border-radius:7px;cursor:pointer;font-size:.8rem;">🗑 Видалити</button>' +
      '</div>';
    var card=document.createElement("div");
    card.className="card"; card.setAttribute("data-book-id",bk.id); card.setAttribute("draggable","true");
    card.innerHTML=
      '<div class="image-placeholder">'+
        '<span class="book-genre-label">'+bk.genre+'</span>'+
        ((bk.popularity>0)?'<span style="position:absolute;top:8px;right:8px;background:rgba(0,0,0,.55);color:#f39c12;border-radius:20px;padding:3px 8px;font-size:.75rem;">🔥 '+bk.popularity+'</span>':'')+
        '<span class="drag-hint">↔ перетягни у кошик</span>'+
      '</div>'+
      '<div class="card-info">'+
        '<h3 class="card-title">'+bk.name+'</h3>'+
        '<p class="author">✍ '+bk.author+'</p>'+
        '<p class="desc">'+bk.description.substring(0,90)+'…</p>'+
        '<div class="card-footer"><span class="price-tag">'+bk.price+' грн</span></div>'+
      '</div>'+
      '<button class="btn-buy '+(inCart?"in-cart":"")+'" data-id="'+bk.id+'">'+
        (inCart?("✓ В кошику ("+ci.qty+")"):"🛒 Купити")+
      '</button>'+adminCtrl;
    cc.appendChild(card);
  }
  
  var cards=cc.querySelectorAll(".card");
  for (var d=0;d<cards.length;d++) (function(cardEl){
    var ghost=document.getElementById("drag-ghost");
    cardEl.addEventListener("dragstart",function(e){
      e.dataTransfer.setData("bookId",cardEl.getAttribute("data-book-id"));
      e.dataTransfer.effectAllowed="copy"; ghost.style.display="flex";
      e.dataTransfer.setDragImage(ghost,20,20); cardEl.classList.add("dragging");
    });
    cardEl.addEventListener("dragend",function(){ cardEl.classList.remove("dragging"); ghost.style.display="none"; });
  })(cards[d]);
  /* Купити */
  cc.querySelectorAll(".btn-buy").forEach(function(btn){
    btn.addEventListener("click",function(){ addToCart(this.dataset.id); loadBooks(); });
  });
  /* Адмін */
  if (isAdmin()) {
    cc.querySelectorAll(".btn-edit-book").forEach(function(btn){
      btn.addEventListener("click",function(){
        var bid=this.dataset.id, bk=null;
        for(var i=0;i<books.length;i++) if(books[i].id==bid){bk=books[i];break;}
        if(bk) openAddBookModal(bk);
      });
    });
    cc.querySelectorAll(".btn-delete-book").forEach(function(btn){
      btn.addEventListener("click",function(){
        var bid=this.dataset.id, nm="";
        for(var i=0;i<books.length;i++) if(books[i].id==bid){nm=books[i].name;break;}
        if(confirm("Видалити «"+nm+"»?")) deleteBook(bid);
      });
    });
  }
}

var cartDrawer=document.getElementById("cart-drawer"),cartOverlay=document.getElementById("cart-overlay"),
    cartTrigger=document.getElementById("cart-trigger"),cartClose=document.getElementById("cart-close"),
    cartItemsEl=document.getElementById("cart-items"),cartTotal=document.getElementById("cart-total-val");

function openCart(){ cartDrawer.classList.add("open"); cartOverlay.classList.add("open"); cartDrawer.setAttribute("aria-hidden","false"); }
function closeCart(){ cartDrawer.classList.remove("open"); cartOverlay.classList.remove("open"); cartDrawer.setAttribute("aria-hidden","true"); }
cartTrigger.addEventListener("click",openCart);
cartClose.addEventListener("click",closeCart);
cartOverlay.addEventListener("click",closeCart);
cartTrigger.addEventListener("dragover",function(e){ e.preventDefault(); e.dataTransfer.dropEffect="copy"; cartTrigger.classList.add("drag-over"); });
cartTrigger.addEventListener("dragleave",function(){ cartTrigger.classList.remove("drag-over"); });
cartTrigger.addEventListener("drop",function(e){ e.preventDefault(); cartTrigger.classList.remove("drag-over"); var bid=e.dataTransfer.getData("bookId"); if(bid){addToCart(bid);loadBooks();openCart();} });

function updateCartUI() {
  var totalQty=0; for(var i=0;i<cart.length;i++) totalQty+=cart[i].qty;
  document.getElementById("cart-count").textContent=totalQty;
  cartItemsEl.innerHTML="";
  if (!cart.length){ cartItemsEl.innerHTML='<li class="cart-empty">Кошик порожній</li>'; cartTotal.textContent=0; return; }
  var total=0;
  for (var j=0;j<cart.length;j++){
    var item=cart[j], lt=item.price*item.qty; total+=lt;
    var li=document.createElement("li"); li.className="cart-item";
    li.innerHTML=
      '<div class="ci-info"><span class="ci-name">'+item.name+'</span><span class="ci-unit-price">'+item.price+' грн/шт</span></div>'+
      '<div class="ci-controls">'+
        '<button class="ci-qty-btn ci-minus" data-id="'+item.id+'">−</button>'+
        '<span class="ci-qty">'+item.qty+'</span>'+
        '<button class="ci-qty-btn ci-plus"  data-id="'+item.id+'">+</button>'+
        '<span class="ci-line-total">'+lt+' грн</span>'+
        '<button class="ci-remove" data-id="'+item.id+'" aria-label="Видалити">✕</button>'+
      '</div>';
    cartItemsEl.appendChild(li);
  }
  cartTotal.textContent=total;
  cartItemsEl.querySelectorAll(".ci-minus").forEach(function(btn){ btn.addEventListener("click",function(){ var it=findCartItem(this.dataset.id); if(!it)return; if(it.qty>1){it.qty--;updateCartUI();loadBooks();updateCharts();}else{removeFromCart(this.dataset.id);} }); });
  cartItemsEl.querySelectorAll(".ci-plus").forEach(function(btn){ btn.addEventListener("click",function(){ var it=findCartItem(this.dataset.id); if(it){it.qty++;updateCartUI();loadBooks();updateCharts();} }); });
  cartItemsEl.querySelectorAll(".ci-remove").forEach(function(btn){ btn.addEventListener("click",function(){ removeFromCart(this.dataset.id); }); });
}

document.getElementById("cart-checkout").addEventListener("click", async function() {
  if (!cart.length) return;
  if (!currentUser) {
    closeCart();
    showToast("⚠️ Увійдіть або зареєструйтесь для оформлення замовлення!",4000);
    setTimeout(function(){openAuthModal("login");},600); return;
  }
  var total=0, items=cart.map(function(it){ total+=it.price*it.qty; return {id:it.id,name:it.name,price:it.price,qty:it.qty}; });
  var order={ id:Date.now(), date:new Date().toLocaleDateString("uk-UA")+" "+new Date().toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"}), items:items, total:total };
  currentUser.orders=(currentUser.orders||[]).concat([order]);
  await updateUserProfile(currentUser.id,{orders:currentUser.orders});
  localStorage.setItem("ls_session",JSON.stringify(currentUser));
  showToast("Дякуємо за замовлення, "+currentUser.firstname+"! 🎉");
  cart=[]; updateCartUI(); closeCart(); loadBooks(); updateCharts();
});

function buildNews(data, append) {
  var list=document.getElementById("news-list");
  if (!append) list.innerHTML="";
  var sorted=data.slice().sort(function(a,b){return new Date(b.date)-new Date(a.date);});
  for (var j=0;j<sorted.length;j++){
    var item=sorted[j];
    var li=document.createElement("li"); li.className="news-item news-"+item.status; li.dataset.id=item.id;
    li.innerHTML=
      '<span class="news-status-dot"></span>'+
      '<div class="news-meta">'+
        '<span class="news-date">'+formatDate(item.date)+'</span>'+
        '<span class="news-title-short'+(item.status!=="normal"?" news-bold":"")+'">'+item.title+'</span>'+
      '</div>';
    (function(ni,li2){
      li2.addEventListener("click",function(){
        list.querySelectorAll(".news-item").forEach(function(x){x.classList.remove("active");});
        li2.classList.add("active"); renderArticle(ni);
        increasePopularity("news", ni.id, ni.popularity||0);
        if(window.innerWidth<=768) document.getElementById("news-article").scrollIntoView({behavior:"smooth",block:"start"});
      });
    })(item,li);
    list.appendChild(li);
  }
  if (!append){
    var first=list.querySelector(".news-item");
    if(first){ first.classList.add("active"); var fid=parseInt(first.dataset.id); for(var fi=0;fi<sorted.length;fi++) if(sorted[fi].id==fid){renderArticle(sorted[fi]);break;} }
  }
}

function renderArticle(item){
  var article=document.getElementById("news-article");
  var badge=item.status==="critical"?"Терміново":item.status==="important"?"Важливо":"Новина";
  article.innerHTML=
    '<div class="article-header news-'+item.status+'"><span class="article-badge">'+badge+'</span><time class="article-date">'+formatDate(item.date)+'</time></div>'+
    '<h3 class="article-title'+(item.status!=="normal"?" article-title-bold":"")+'">'+item.title+'</h3>'+
    '<p class="article-body">'+item.body+'</p>';
}
function formatDate(iso){
  var d=new Date(iso); return d.toLocaleDateString("uk-UA",{day:"numeric",month:"long",year:"numeric"})+" "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
}

var CHART_COLORS=["#e67e22","#3498db","#27ae60","#e74c3c","#9b59b6","#1abc9c","#f39c12","#2c3e50","#e91e63","#00bcd4","#8bc34a","#ff5722","#607d8b","#795548","#ff9800","#673ab7","#009688","#4caf50","#03a9f4","#cddc39"];
function getChartData(){ var l=[],d=[],c=[]; for(var i=0;i<cart.length;i++){l.push(cart[i].name.length>20?cart[i].name.substring(0,18)+"…":cart[i].name);d.push(cart[i].qty);c.push(CHART_COLORS[i%CHART_COLORS.length]);} return{labels:l,data:d,colors:c}; }
function updateCharts(){
  var con=document.getElementById("charts-container"),emp=document.getElementById("charts-empty");
  if(!cart.length){con.style.display="none";emp.style.display="flex";if(mainChart){mainChart.destroy();mainChart=null;}return;}
  con.style.display="block";emp.style.display="none";renderChart(currentChartType);
}
function renderChart(type){
  var cd=getChartData(),ctx=document.getElementById("main-chart").getContext("2d");
  if(mainChart){mainChart.destroy();mainChart=null;}
  var cfg={};
  if(type==="pie") cfg={type:"doughnut",data:{labels:cd.labels,datasets:[{data:cd.data,backgroundColor:cd.colors,borderWidth:3,borderColor:"#fff"}]},options:{responsive:true,plugins:{legend:{position:"right",labels:{font:{size:13},color:"#1e2d3d"}},tooltip:{callbacks:{label:function(c){var t=c.dataset.data.reduce(function(a,b){return a+b;},0),p=Math.round(c.parsed/t*100);return " "+c.label+": "+c.parsed+" шт ("+p+"%)";}}}}}}; 
  else if(type==="bar") cfg={type:"bar",data:{labels:cd.labels,datasets:[{label:"Кількість (шт)",data:cd.data,backgroundColor:cd.colors,borderRadius:8,borderSkipped:false}]},options:{responsive:true,plugins:{legend:{display:false},tooltip:{callbacks:{label:function(c){return " "+c.parsed.y+" шт";}}}},scales:{y:{beginAtZero:true,ticks:{stepSize:1,color:"#7f8c8d"},grid:{color:"#dde4ec"}},x:{ticks:{color:"#1e2d3d",font:{size:12}},grid:{display:false}}}}};
  else cfg={type:"line",data:{labels:cd.labels,datasets:[{label:"Кількість (шт)",data:cd.data,borderColor:"#e67e22",backgroundColor:"rgba(230,126,34,0.12)",pointBackgroundColor:cd.colors,pointRadius:8,pointHoverRadius:11,fill:true,tension:0.35}]},options:{responsive:true,plugins:{legend:{display:false},tooltip:{callbacks:{label:function(c){return " "+c.parsed.y+" шт";}}}},scales:{y:{beginAtZero:true,ticks:{stepSize:1,color:"#7f8c8d"},grid:{color:"#dde4ec"}},x:{ticks:{color:"#1e2d3d",font:{size:12}},grid:{display:false}}}}};
  mainChart=new Chart(ctx,cfg);
}
document.querySelectorAll(".chart-tab").forEach(function(btn){
  btn.addEventListener("click",function(){ document.querySelectorAll(".chart-tab").forEach(function(b){b.classList.remove("active");}); this.classList.add("active"); currentChartType=this.dataset.chart; if(cart.length>0)renderChart(currentChartType); });
});

function initSubscribeBanner(){
  if(localStorage.getItem("subscribed"))return;
  var banner=document.getElementById("subscribe-banner");
  setTimeout(function(){banner.classList.add("visible");banner.setAttribute("aria-hidden","false");},4000);
  document.getElementById("subscribe-yes").addEventListener("click",function(){localStorage.setItem("subscribed","yes");banner.classList.remove("visible");showToast("Дякуємо за підписку! 🎉");});
  document.getElementById("subscribe-no").addEventListener("click",function(){localStorage.setItem("subscribed","no");banner.classList.remove("visible");});
}

function showToast(msg,dur){
  if(!dur)dur=3000; var t=document.getElementById("toast"); t.textContent=msg; t.classList.add("visible");
  setTimeout(function(){t.classList.remove("visible");},dur);
}

var AD_DELAY=30,AD_COUNTDOWN=7,adShown=false;
function openAdModal(){
  if(adShown)return; adShown=true;
  var modal=document.getElementById("ad-modal"),overlay=document.getElementById("ad-overlay"),
      closeBtn=document.getElementById("ad-close"),countEl=document.getElementById("ad-countdown"),
      ringFg=document.getElementById("ring-fg"),circ=2*Math.PI*15;
  ringFg.style.strokeDasharray=circ; ringFg.style.strokeDashoffset=0;
  modal.setAttribute("aria-hidden","false"); modal.classList.add("open"); overlay.classList.add("open");
  var remaining=AD_COUNTDOWN; countEl.textContent=remaining;
  var tick=setInterval(function(){
    remaining--; countEl.textContent=remaining;
    ringFg.style.strokeDashoffset=circ*(1-remaining/AD_COUNTDOWN);
    if(remaining<=0){clearInterval(tick);closeBtn.disabled=false;closeBtn.classList.add("active");countEl.closest(".ad-timer-wrap").innerHTML='<span class="ad-timer-ready">Можна закрити</span>';}
  },1000);
  function closeAd(){modal.classList.remove("open");overlay.classList.remove("open");modal.setAttribute("aria-hidden","true");clearInterval(tick);}
  closeBtn.addEventListener("click",closeAd);
  overlay.addEventListener("click",function(){if(!closeBtn.disabled)closeAd();});
  document.getElementById("ad-cta").addEventListener("click",function(){
    closeAd();
    var genre=this.dataset.adGenre||"класика";
    document.getElementById("category-select").value=genre;
    categorySelect.dispatchEvent(new Event("change"));
    window.scrollTo({top:0,behavior:"smooth"});
  });
}
setTimeout(openAdModal,AD_DELAY*1000);
window.addEventListener("scroll",function(){var main=document.querySelector("main");if(!main||adShown)return;var rect=main.getBoundingClientRect();if(-rect.top>main.offsetHeight*0.7)openAdModal();});
window.addEventListener("scroll",function(){var u=document.getElementById("up-btn");u.style.display=window.scrollY>window.innerHeight*0.6?"flex":"none";});
document.getElementById("up-btn").addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});

searchInput.addEventListener("input",loadBooks);
categorySelect.addEventListener("change",loadBooks);
sortSelect.addEventListener("change",loadBooks);

function openUserCabinet(){
  if(!currentUser){openAuthModal("login");return;}
  var old=document.getElementById("cabinet-modal");if(old)old.remove();
  var u=currentUser, orders=u.orders||[];
  var ordersHtml="";
  if(!orders.length) ordersHtml='<p style="color:#999;text-align:center;padding:16px 0;">Замовлень ще немає.</p>';
  else {
    ordersHtml='<table style="width:100%;border-collapse:collapse;font-size:.85rem;"><thead><tr style="background:#f0f4f8;"><th style="padding:8px;text-align:left;border-bottom:1px solid #dde4ec;">Дата</th><th style="padding:8px;text-align:left;border-bottom:1px solid #dde4ec;">Товари</th><th style="padding:8px;text-align:right;border-bottom:1px solid #dde4ec;">Сума</th></tr></thead><tbody>';
    for(var i=0;i<orders.length;i++){
      var o=orders[i],items=(o.items||[]).map(function(it){return it.name+"×"+it.qty;}).join(", ");
      ordersHtml+='<tr><td style="padding:8px;border-bottom:1px solid #eef1f5;">'+(o.date||"—")+'</td><td style="padding:8px;border-bottom:1px solid #eef1f5;">'+(items||"—")+'</td><td style="padding:8px;text-align:right;border-bottom:1px solid #eef1f5;font-weight:600;">'+(o.total||0)+' грн</td></tr>';
    }
    ordersHtml+='</tbody></table>';
  }
  var modal=document.createElement("div"); modal.id="cabinet-modal";
  modal.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:center;justify-content:center;";
  modal.innerHTML=
    '<div style="background:#fff;border-radius:16px;padding:32px 28px;width:min(600px,97vw);max-height:92vh;overflow-y:auto;position:relative;">'+
      '<button id="cab-close" style="position:absolute;top:14px;right:18px;font-size:22px;background:none;border:none;cursor:pointer;">✕</button>'+
      '<h2 style="margin:0 0 4px;font-size:1.35rem;">👤 Особистий кабінет</h2>'+
      '<p style="margin:0 0 22px;color:#7f8c8d;font-size:.9rem;">'+(isAdmin()?"🔑 Адміністратор":"Користувач")+'</p>'+
      '<h3 style="font-size:1rem;margin:0 0 12px;border-bottom:2px solid #f0f4f8;padding-bottom:8px;">📋 Особисті дані</h3>'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;">'+
        '<div><label style="display:block;font-size:.8rem;color:#555;margin-bottom:3px;">Ім\'я</label><input id="cab-fn" value="'+(u.firstname||"")+'" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:7px;box-sizing:border-box;"></div>'+
        '<div><label style="display:block;font-size:.8rem;color:#555;margin-bottom:3px;">Прізвище</label><input id="cab-ln" value="'+(u.lastname||"")+'" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:7px;box-sizing:border-box;"></div>'+
        '<div><label style="display:block;font-size:.8rem;color:#555;margin-bottom:3px;">Email</label><input id="cab-em" type="email" value="'+(u.email||"")+'" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:7px;box-sizing:border-box;"></div>'+
        '<div><label style="display:block;font-size:.8rem;color:#555;margin-bottom:3px;">Телефон</label><input id="cab-ph" type="tel" value="'+(u.phone||"")+'" placeholder="+380..." style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:7px;box-sizing:border-box;"></div>'+
      '</div>'+
      '<button id="cab-save-info" style="width:100%;padding:10px;background:#3498db;color:#fff;border:none;border-radius:8px;font-size:.95rem;cursor:pointer;margin-bottom:24px;">💾 Зберегти дані</button>'+
      '<h3 style="font-size:1rem;margin:0 0 12px;border-bottom:2px solid #f0f4f8;padding-bottom:8px;">🔐 Зміна пароля</h3>'+
      '<input id="cab-op"  type="password" placeholder="Поточний пароль"        style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:7px;box-sizing:border-box;margin-bottom:10px;">'+
      '<input id="cab-np"  type="password" placeholder="Новий пароль (мін. 8)"  style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:7px;box-sizing:border-box;margin-bottom:10px;">'+
      '<input id="cab-np2" type="password" placeholder="Повторіть новий пароль" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:7px;box-sizing:border-box;margin-bottom:10px;">'+
      '<div id="cab-pwd-err" style="color:#e74c3c;font-size:.83rem;margin-bottom:8px;display:none;"></div>'+
      '<button id="cab-save-pwd" style="width:100%;padding:10px;background:#e67e22;color:#fff;border:none;border-radius:8px;font-size:.95rem;cursor:pointer;margin-bottom:24px;">🔑 Змінити пароль</button>'+
      '<h3 style="font-size:1rem;margin:0 0 12px;border-bottom:2px solid #f0f4f8;padding-bottom:8px;">📦 Мої замовлення</h3>'+
      ordersHtml+
    '</div>';
  document.body.appendChild(modal);
  document.getElementById("cab-close").addEventListener("click",function(){modal.remove();});
  modal.addEventListener("click",function(e){if(e.target===modal)modal.remove();});
  document.getElementById("cab-save-info").addEventListener("click",async function(){
    var fn=document.getElementById("cab-fn").value.trim(),ln=document.getElementById("cab-ln").value.trim(),
        em=document.getElementById("cab-em").value.trim(),ph=document.getElementById("cab-ph").value.trim();
    if(!fn||!em){showToast("⚠️ Ім'я та email обов'язкові!");return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){showToast("⚠️ Невірний формат email!");return;}
    var upd=await updateUserProfile(currentUser.id,{firstname:fn,lastname:ln,email:em,phone:ph});
    if(upd){Object.assign(currentUser,{firstname:fn,lastname:ln,email:em,phone:ph});localStorage.setItem("ls_session",JSON.stringify(currentUser));updateHeaderUser();showToast("✅ Дані збережено!");}
    else showToast("❌ Помилка збереження.");
  });
  document.getElementById("cab-save-pwd").addEventListener("click",async function(){
    var op=document.getElementById("cab-op").value,np=document.getElementById("cab-np").value,
        np2=document.getElementById("cab-np2").value,errEl=document.getElementById("cab-pwd-err");
    errEl.style.display="none";
    if(op!==currentUser.password){errEl.textContent="Поточний пароль невірний.";errEl.style.display="block";return;}
    var ve=validatePassword(np); if(ve){errEl.textContent=ve;errEl.style.display="block";return;}
    if(np!==np2){errEl.textContent="Нові паролі не збігаються.";errEl.style.display="block";return;}
    var upd=await updateUserProfile(currentUser.id,{password:np});
    if(upd){currentUser.password=np;localStorage.setItem("ls_session",JSON.stringify(currentUser));["cab-op","cab-np","cab-np2"].forEach(function(id){document.getElementById(id).value="";});showToast("✅ Пароль змінено!");}
    else showToast("❌ Помилка зміни пароля.");
  });
}

(async function init(){
  await initUsers();   
  await fetchOffers(); 
  await fetchNews();   
  await fetchAds();    
  initSubscribeBanner();
  updateCartUI();
  updateCharts();
})();

(function(){
  var sess=localStorage.getItem("ls_session");
  if(sess){ try{ currentUser=JSON.parse(sess); updateHeaderUser(); updateAdminUI(); }catch(e){localStorage.removeItem("ls_session");} }
})();

function updateHeaderUser(){
  var btn=document.getElementById("login-trigger");
  if(currentUser){ btn.textContent=(currentUser.role==="admin"?"🔑 ":"👤 ")+currentUser.username; btn.classList.add("btn-logged"); }
  else { btn.textContent="Вхід"; btn.classList.remove("btn-logged"); }
}
function openAuthModal(tab){ var m=document.getElementById("auth-modal"),o=document.getElementById("auth-overlay"); m.setAttribute("aria-hidden","false"); m.classList.add("open"); o.classList.add("open"); switchAuthTab(tab||"login"); clearAuthErrors(); }
function closeAuthModal(){ var m=document.getElementById("auth-modal"),o=document.getElementById("auth-overlay"); m.classList.remove("open"); o.classList.add("closing"); setTimeout(function(){o.classList.remove("open","closing");m.setAttribute("aria-hidden","true");},300); clearAuthErrors(); }
document.getElementById("auth-modal-close").addEventListener("click",closeAuthModal);
document.getElementById("auth-overlay").addEventListener("click",closeAuthModal);
function switchAuthTab(tab){ document.querySelectorAll(".auth-tab").forEach(function(b){b.classList.toggle("active",b.dataset.tab===tab);}); document.getElementById("auth-login-panel").classList.toggle("active",tab==="login"); document.getElementById("auth-register-panel").classList.toggle("active",tab==="register"); clearAuthErrors(); }
document.querySelectorAll(".auth-tab").forEach(function(btn){btn.addEventListener("click",function(){switchAuthTab(this.dataset.tab);});});
document.querySelectorAll(".auth-switch-link").forEach(function(btn){btn.addEventListener("click",function(){switchAuthTab(this.dataset.to);});});
document.querySelectorAll(".auth-eye").forEach(function(btn){btn.addEventListener("click",function(){var inp=document.getElementById(this.dataset.target);inp.type=inp.type==="password"?"text":"password";this.textContent=inp.type==="password"?"👁":"🙈";});});
document.getElementById("reg-password").addEventListener("input",function(){
  var fill=document.getElementById("pwd-strength-fill"),val=this.value,score=0;
  if(val.length>=8)score++;if(/[A-ZА-ЯІЇЄЁ]/.test(val))score++;if(/[0-9]/.test(val))score++;if(/[^a-zA-Zа-яА-ЯіїєёІЇЄ0-9]/.test(val))score++;
  fill.className="pwd-fill"; if(score===1)fill.classList.add("weak");else if(score===2)fill.classList.add("fair");else if(score===3)fill.classList.add("good");else if(score>=4)fill.classList.add("strong");
  fill.style.width=(score*25)+"%";
});
function clearAuthErrors(){ document.querySelectorAll(".auth-field-error").forEach(function(el){el.textContent="";}); document.querySelectorAll(".auth-input-wrap").forEach(function(el){el.classList.remove("error","ok");}); document.getElementById("login-global-error").style.display="none"; }
function setFieldError(iid,eid,msg){var inp=document.getElementById(iid),err=document.getElementById(eid);if(err)err.textContent=msg;if(inp)inp.closest(".auth-input-wrap").classList.add("error");}
function setFieldOk(iid){var inp=document.getElementById(iid);if(inp)inp.closest(".auth-input-wrap").classList.add("ok");}
function validatePassword(pwd){if(pwd.length<8)return"Мінімум 8 символів";if(!/[A-Za-zА-ЯІЇЄа-яіїє]/.test(pwd))return"Має містити літери";if(!/[0-9]/.test(pwd))return"Має містити цифри";return null;}

document.getElementById("login-submit").addEventListener("click",async function(){
  var un=document.getElementById("login-username").value.trim(),pw=document.getElementById("login-password").value,
      errBox=document.getElementById("login-global-error");
  if(!un||!pw){errBox.style.display="flex";return;}
  var found=await findUser(un,pw);
  if(!found){errBox.style.display="flex";return;}
  currentUser={id:found.id,username:found.username,firstname:found.firstname,lastname:found.lastname||"",
               email:found.email,phone:found.phone||"",password:found.password,role:found.role||"user",orders:found.orders||[]};
  localStorage.setItem("ls_session",JSON.stringify(currentUser));
  updateHeaderUser(); updateAdminUI(); loadBooks(); closeAuthModal();
  showToast("✅ Вітаємо, "+found.firstname+"!"+(currentUser.role==="admin"?" (Адміністратор)":"")+" Ви увійшли.",3500);
});

document.getElementById("register-submit").addEventListener("click",async function(){
  clearAuthErrors();
  var fn=document.getElementById("reg-firstname").value.trim(),ln=document.getElementById("reg-lastname").value.trim(),
      em=document.getElementById("reg-email").value.trim(),un=document.getElementById("reg-username").value.trim(),
      pw=document.getElementById("reg-password").value,pw2=document.getElementById("reg-password2").value,hasErr=false;
  if(!fn){setFieldError("reg-firstname","err-reg-firstname","Введіть ім'я");hasErr=true;}else setFieldOk("reg-firstname");
  if(!em||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){setFieldError("reg-email","err-reg-email","Введіть коректний email");hasErr=true;}else setFieldOk("reg-email");
  if(un.length<4){setFieldError("reg-username","err-reg-username","Мінімум 4 символи");hasErr=true;}
  else{ var taken=await isUsernameTaken(un); if(taken){setFieldError("reg-username","err-reg-username","Логін вже зайнятий");hasErr=true;}else setFieldOk("reg-username"); }
  var pe=validatePassword(pw); if(pe){setFieldError("reg-password","err-reg-password",pe);hasErr=true;}else setFieldOk("reg-password");
  if(!pw2){setFieldError("reg-password2","err-reg-password2","Повторіть пароль");hasErr=true;}
  else if(pw!==pw2){setFieldError("reg-password2","err-reg-password2","Паролі не збігаються");hasErr=true;}
  else if(!pe)setFieldOk("reg-password2");
  if(hasErr)return;
  var nu=await registerUser({username:un,firstname:fn,lastname:ln,email:em,phone:"",password:pw});
  currentUser={id:nu.id,username:nu.username,firstname:nu.firstname,lastname:nu.lastname||"",
               email:nu.email,phone:"",password:nu.password,role:"user",orders:[]};
  localStorage.setItem("ls_session",JSON.stringify(currentUser));
  updateHeaderUser(); updateAdminUI(); closeAuthModal();
  showToast("🎉 Реєстрація успішна! Вітаємо, "+fn+"!",4000);
});

document.getElementById("login-trigger").addEventListener("click",function(){
  if(currentUser){
    var ex=document.getElementById("user-dropdown");if(ex){ex.remove();return;}
    var dd=document.createElement("div");dd.id="user-dropdown";
    dd.style.cssText="position:fixed;top:68px;right:20px;background:#fff;border-radius:10px;box-shadow:0 4px 20px rgba(0,0,0,.15);z-index:8888;overflow:hidden;min-width:180px;";
    dd.innerHTML='<button id="dd-cab" style="display:block;width:100%;padding:13px 18px;background:none;border:none;cursor:pointer;text-align:left;font-size:.95rem;border-bottom:1px solid #f0f4f8;">👤 Особистий кабінет</button><button id="dd-out" style="display:block;width:100%;padding:13px 18px;background:none;border:none;cursor:pointer;text-align:left;font-size:.95rem;color:#e74c3c;">🚪 Вийти</button>';
    document.body.appendChild(dd);
    document.getElementById("dd-cab").addEventListener("click",function(){dd.remove();openUserCabinet();});
    document.getElementById("dd-out").addEventListener("click",function(){
      dd.remove();
      if(confirm("Вийти з акаунту "+currentUser.username+"?")){
        currentUser=null;localStorage.removeItem("ls_session");updateHeaderUser();updateAdminUI();loadBooks();showToast("До побачення! 👋");
      }
    });
    setTimeout(function(){
      document.addEventListener("click",function closeDd(e){
        if(!dd.contains(e.target)&&e.target!==document.getElementById("login-trigger")){dd.remove();document.removeEventListener("click",closeDd);}
      });
    },100);
    return;
  }
  openAuthModal("login");
});