// =========================================================
// KHAI BÁO BIẾN THEO ĐÚNG SLIDE BÀI TẬP 1 - 5
// =========================================================
var name = "Trần Hữu Thiện";
var mssv = 88242020346;
var level = 1;
var xp = 0;
var skillPoints = 5;
var strength = 0;
var agility = 0;
var intel = 0;
var phancap = "Tập Sự";

var health = 105;
var maxHeroHp = 105;
var dragonHealth = 600;
var maxDragonHp = 600;
var dragonStr = 100;
var dragonAgi = 15;
var dragonInt = 80;

var gameContinue = false;
var turnCount = 0;
var soundEnabled = true;
var isBusy = false;

// =========================================================
// HỆ THỐNG ÂM THANH WEB AUDIO API (KHÔNG CẦN FILE MP3 NGOÀI)
// =========================================================
function toggleSound() {
    soundEnabled = !soundEnabled;
    document.getElementById("btn-sound").innerText = soundEnabled ? "🔊 Âm thanh: BẬT" : "🔇 Âm thanh: TẮT";
}

function playSound(type) {
    if (!soundEnabled) return;
    try {
        var ctx = new (window.AudioContext || window.webkitAudioContext)();
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === "start") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(440, ctx.currentTime);
            osc.frequency.setValueAtTime(554, ctx.currentTime + 0.1);
            osc.frequency.setValueAtTime(659, ctx.currentTime + 0.2);
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            osc.start(); osc.stop(ctx.currentTime + 0.35);
        } else if (type === "slash") {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(480, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.2);
            gain.gain.setValueAtTime(0.25, ctx.currentTime);
            osc.start(); osc.stop(ctx.currentTime + 0.22);
        } else if (type === "crit") {
            osc.type = "square";
            osc.frequency.setValueAtTime(720, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(95, ctx.currentTime + 0.35);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            osc.start(); osc.stop(ctx.currentTime + 0.36);
        } else if (type === "dodge") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(420, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.16);
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            osc.start(); osc.stop(ctx.currentTime + 0.18);
        } else if (type === "fire") {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(190, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.35);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            osc.start(); osc.stop(ctx.currentTime + 0.36);
        } else if (type === "win") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(523, ctx.currentTime);
            osc.frequency.setValueAtTime(659, ctx.currentTime + 0.14);
            osc.frequency.setValueAtTime(784, ctx.currentTime + 0.28);
            osc.frequency.setValueAtTime(1046, ctx.currentTime + 0.42);
            gain.gain.setValueAtTime(0.28, ctx.currentTime);
            osc.start(); osc.stop(ctx.currentTime + 0.6);
        } else if (type === "lose") {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(220, ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(70, ctx.currentTime + 0.55);
            gain.gain.setValueAtTime(0.28, ctx.currentTime);
            osc.start(); osc.stop(ctx.currentTime + 0.56);
        }
    } catch (e) {}
}

// =========================================================
// HIỆU ỨNG HÌNH ẢNH & CẬP NHẬT GIAO DIỆN
// =========================================================
function capNhatGiaoDien() {
    document.getElementById("ui-hero-name").innerText = name;
    document.getElementById("student-subtitle").innerText = name + " • MSSV: " + mssv;
    document.getElementById("ui-hero-badge").innerText = "Lv." + level + " • " + (phancap || "Tập Sự");
    document.getElementById("ui-str").innerText = Math.round(strength);
    document.getElementById("ui-agi").innerText = Math.round(agility);
    document.getElementById("ui-int").innerText = Math.round(intel);
    document.getElementById("ui-xp").innerText = xp;
    document.getElementById("ui-turn").innerText = "LƯỢT: " + turnCount;

    var curHero = Math.max(0, Math.round(health));
    var curDragon = Math.max(0, Math.round(dragonHealth));
    document.getElementById("ui-hero-hp-bar").style.width = (curHero / maxHeroHp * 100) + "%";
    document.getElementById("ui-hero-hp-text").innerText = "HP: " + curHero + " / " + maxHeroHp;
    document.getElementById("ui-dragon-hp-bar").style.width = (curDragon / maxDragonHp * 100) + "%";
    document.getElementById("ui-dragon-hp-text").innerText = "HP: " + curDragon + " / " + maxDragonHp;
}

function ghiNhatKy(noiDung, loai) {
    var box = document.getElementById("ui-logs");
    var item = document.createElement("div");
    item.className = "log-entry " + (loai || "");
    item.innerHTML = noiDung;
    box.prepend(item);
}

function hienChuBay(text, color, isHeroSide) {
    var stage = document.getElementById("battle-stage");
    var el = document.createElement("div");
    el.className = "float-text";
    el.style.color = color;
    el.style.left = isHeroSide ? "22%" : "68%";
    el.style.bottom = "175px";
    el.innerText = text;
    stage.appendChild(el);
    setTimeout(function () { el.remove(); }, 1100);
}

function hieuUngAnhHungDanh(isCrit) {
    var hero = document.getElementById("hero-sprite");
    var dragon = document.getElementById("dragon-sprite");
    var slash = document.getElementById("vfx-slash");
    var stage = document.getElementById("battle-stage");

    hero.classList.add("hero-attacking");
    setTimeout(function () {
        dragon.classList.add("hit-flash");
        slash.classList.add("slash-anim");
        if (isCrit) stage.classList.add("stage-shake");
    }, 180);

    setTimeout(function () {
        hero.classList.remove("hero-attacking");
        dragon.classList.remove("hit-flash");
        slash.classList.remove("slash-anim");
        stage.classList.remove("stage-shake");
    }, 520);
}

function hieuUngRongDanh(isCrit) {
    var hero = document.getElementById("hero-sprite");
    var dragon = document.getElementById("dragon-sprite");
    var fire = document.getElementById("vfx-fire");
    var stage = document.getElementById("battle-stage");

    dragon.classList.add("dragon-attacking");
    fire.classList.add("fire-anim");
    setTimeout(function () {
        hero.classList.add("hit-flash");
        if (isCrit) stage.classList.add("stage-shake");
    }, 200);

    setTimeout(function () {
        dragon.classList.remove("dragon-attacking");
        fire.classList.remove("fire-anim");
        hero.classList.remove("hit-flash");
        stage.classList.remove("stage-shake");
    }, 520);
}

function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

// =========================================================
// BÀI TẬP 1 - 4: KHỞI TẠO NHÂN VẬT, IF/ELSE & SWITCH/CASE
// =========================================================
function batDauHanhTrinh() {
    playSound("start");
    document.getElementById("ui-logs").innerHTML = "";

    // Bài tập 1 & 2: Tạo biến & Toán tử số học
    level = 1;
    xp = 0;
    skillPoints = 5;
    level++;
    xp = 150 * (level - 1) + 200;
    skillPoints = skillPoints + xp / 10;

    strength = 0.6 * skillPoints + 0.1 * xp;
    agility = 0.2 * skillPoints + 0.2 * xp;
    intel = 0.2 * skillPoints + 10 * level;
    xp = xp + 200;
    ghiNhatKy("✨ <b>" + name + "</b> (MSSV: " + mssv + ") quyết tâm trở thành Anh Hùng JS! Lên cấp 3 (XP +200).");

    // Bài tập 4: Kiểm tra tên bằng if...else
    var tenNhap = prompt("Bạn tên gì?", name);
    if (name == tenNhap) {
        console.log("Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
        intel += 5;
        ghiNhatKy("🧠 Chính xác! Bạn nhớ rõ tên mình: <b>intel +5</b>.");
    } else {
        console.log("Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!");
        intel -= 5;
        ghiNhatKy("😅 Nhập nhầm tên rồi! Bị trừ <b>intel -5</b>.", "dragon");
    }

    // Bài tập 4: Chọn phân cấp bằng switch...case
    var luachon = prompt("Bạn muốn chọn phân cấp nào?\na: Chiến Binh | b: Sát Thủ | c: Thợ Săn", "a");
    phancap = "";
    switch (luachon) {
        case "a":
            phancap = "Chiến Binh";
            strength += 15;
            agility -= 10;
            intel -= 5;
            break;
        case "b":
            phancap = "Sát Thủ";
            strength -= 15;
            agility += 10;
            intel += 5;
            break;
        case "c":
            phancap = "Thợ Săn";
            strength -= 15;
            agility += 15;
            break;
        default:
            phancap = "Tự Do";
            break;
    }

    xp += 700;
    // Chuẩn bị trước trận chiến Rồng Già
    level = 5;
    health = level + 100;
    maxHeroHp = health;
    dragonHealth = 600;
    maxDragonHp = dragonHealth;
    turnCount = 0;
    gameContinue = true;

    console.log(strength);
    console.log(agility);
    console.log(intel);

    ghiNhatKy("🛡️ Lên cấp 5! Phân cấp: <b>" + phancap + "</b> (STR: " + strength + " | AGI: " + agility + " | INT: " + intel + "). Sẵn sàng diệt Rồng!");
    document.getElementById("ui-status").innerText = "ĐANG GIAO CHIẾN";
    document.getElementById("btn-start").disabled = true;
    document.getElementById("btn-turn").disabled = false;
    document.getElementById("btn-auto").disabled = false;
    capNhatGiaoDien();
}

// =========================================================
// BÀI TẬP 5: LOGIC 1 LƯỢT ĐÁNH & VÒNG LẶP WHILE DIỆT RỒNG
// =========================================================
async function thucHienMotLuot() {
    if (!gameContinue || isBusy) return;
    isBusy = true;
    turnCount++;

    // 1. Anh hùng tấn công!
    var heroHit = Math.random() * 100 > dragonAgi;
    if (heroHit) {
        var heroCritical = Math.random() * 100 < intel;
        dragonHealth = dragonHealth - strength;
        hieuUngAnhHungDanh(heroCritical);

        if (heroCritical) {
            playSound("crit");
            dragonHealth = dragonHealth - strength * 2; // Double damage
            var tongSatThuong = strength * 3;
            hienChuBay("CHÍ MẠNG! -" + tongSatThuong, "#fde047", false);
            ghiNhatKy("💥 <b>[Lượt " + turnCount + "] TRẢM LONG + CHÍ MẠNG!</b> Gây tổng cộng <b>" + tongSatThuong + "</b> sát thương cho Rồng!", "crit");
        } else {
            playSound("slash");
            hienChuBay("-" + strength, "#38bdf8", false);
            ghiNhatKy("⚔️ <b>[Lượt " + turnCount + "] TRẢM LONG!</b> Bạn gây sát thương <b>" + strength + "</b> điểm cho Rồng!");
        }
    } else {
        playSound("dodge");
        hienChuBay("XÍ HỤT!", "#94a3b8", false);
        ghiNhatKy("💨 <b>[Lượt " + turnCount + "] XÍ HỤT!</b> Rồng đã lượn tránh được đòn tấn công của Bạn!", "dodge");
    }
    capNhatGiaoDien();

    // Kiểm tra Rồng đã bị hạ chưa
    if (dragonHealth <= 0) {
        gameContinue = false;
        level = 6;
        xp += 600;
        playSound("win");
        capNhatGiaoDien();
        ghiNhatKy("🏆 <b>CHIẾN THẮNG!!!</b> Đạt danh hiệu <b>“Dũng sĩ diệt Rồng”</b>! Lên cấp 6! XP +600!", "win");
        document.getElementById("ui-status").innerText = "CHIẾN THẮNG";
        ketThucTranDau();
        isBusy = false;
        return;
    }

    await sleep(600);

    // 2. Rồng tấn công!
    var dragonHit = Math.random() * 100 > agility;
    if (dragonHit) {
        var dragonCritical = Math.random() * 100 < dragonInt;
        health = health - dragonStr;
        hieuUngRongDanh(dragonCritical);

        if (dragonCritical) {
            playSound("crit");
            health = health - dragonStr * 2; // Double damage
            var tongLua = dragonStr * 3;
            hienChuBay("CHÍ MẠNG! -" + tongLua, "#ef4444", true);
            ghiNhatKy("🔥 <b>HỎA CẦU CHÍ MẠNG!</b> Rồng gây tổng <b>" + tongLua + "</b> sát thương cho Bạn!", "dragon");
        } else {
            playSound("fire");
            hienChuBay("-" + dragonStr, "#fb923c", true);
            ghiNhatKy("🔥 <b>HỎA CẦU!</b> Rồng gây sát thương <b>" + dragonStr + "</b> điểm cho Bạn!", "dragon");
        }
    } else {
        playSound("dodge");
        hienChuBay("NÉ ĐÒN!", "#34d399", true);
        ghiNhatKy("🛡️ <b>XÍ HỤT!</b> Bạn đã tránh được đòn tấn công từ Rồng!", "dodge");
    }
    capNhatGiaoDien();

    // Kiểm tra xem Anh Hùng có bị nướng?!
    if (health <= 0) {
        gameContinue = false;
        playSound("lose");
        ghiNhatKy("💀 <b>THẤT BẠI!!!</b> Chúc mừng bạn đã có tên trên menu món tối của Rồng: <b>Hiệp sĩ nướng lá lốt!</b>", "dragon");
        document.getElementById("ui-status").innerText = "THẤT BẠI";
        ketThucTranDau();
    }

    isBusy = false;
}

// Chạy tự động toàn bộ trận chiến bằng vòng lặp while (gameContinue)
async function tuDongChienDau() {
    document.getElementById("btn-turn").disabled = true;
    document.getElementById("btn-auto").disabled = true;
    while (gameContinue) {
        await thucHienMotLuot();
        if (gameContinue) {
            await sleep(650);
        }
    }
}

function ketThucTranDau() {
    document.getElementById("btn-turn").disabled = true;
    document.getElementById("btn-auto").disabled = true;
}
