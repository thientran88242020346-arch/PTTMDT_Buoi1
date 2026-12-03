// Hàm tạo hiệu ứng âm thanh bằng Web Audio API
function playSound(type) {
    try {
        var ctx = new (window.AudioContext || window.webkitAudioContext)();
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === "hit") {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(320, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.18);
            gain.gain.setValueAtTime(0.25, ctx.currentTime);
        } else if (type === "crit") {
            osc.type = "square";
            osc.frequency.setValueAtTime(600, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.3);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
        } else if (type === "dodge") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(450, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
        } else if (type === "win") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(523, ctx.currentTime);
            osc.frequency.setValueAtTime(659, ctx.currentTime + 0.15);
            osc.frequency.setValueAtTime(784, ctx.currentTime + 0.3);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
        } else {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(180, ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(65, ctx.currentTime + 0.45);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
        }
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
    } catch (e) {}
}

function addLog(text, cls) {
    var logEl = document.getElementById("battle-log");
    if (logEl) {
        logEl.innerHTML += '<div class="log-item ' + (cls || '') + '">' + text + '</div>';
    }
}

function updateArenaUI(maxHeroHp, maxDragonHp) {
    var curHero = Math.max(0, health);
    var curDragon = Math.max(0, dragonHealth);
    document.getElementById("hero-hp-bar").style.width = (curHero / maxHeroHp * 100) + "%";
    document.getElementById("hero-hp-text").innerText = "HP: " + curHero + " / " + maxHeroHp;
    document.getElementById("dragon-hp-bar").style.width = (curDragon / maxDragonHp * 100) + "%";
    document.getElementById("dragon-hp-text").innerText = "HP: " + curDragon + " / " + maxDragonHp;
}

// --- GIỮ NGUYÊN LOGIC BÀI TẬP 1 ĐẾN 4 ---
name = "Trần Hữu Thiện";
mssv = 88242020346;
var introHtml = "Tôi tên là <b>" + name + "</b> – MSSV: <b>" + mssv + "</b> sẽ quyết tâm trở thành 1 anh hùng JS";

level = 1;
xp = 0;
skillPoints = 5;
level++;
xp = 150 * (level - 1) + 200;
skillPoints = skillPoints + xp / 10;
introHtml += "<br>" + name + " sẽ là Anh Hùng Javascript | Cấp độ hiện tại: " + level;

strength = 0.6 * skillPoints + 0.1 * xp;
agility = 0.2 * skillPoints + 0.2 * xp;
intel = 0.2 * skillPoints + 10 * level;
introHtml += "<br>Chỉ số strength của bạn là " + strength;
introHtml += "<br>LEVEL UP! Chúc mừng bạn lên cấp 3! XP +200";
xp = xp + 200;

tenNhap = prompt("Bạn tên gì?", "");
if (name == tenNhap) {
    console.log("Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
    intel += 5;
} else {
    console.log("Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!");
    intel -= 5;
}

luachon = prompt("Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn");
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
}
introHtml += "<br>LEVEL UP! Chúc mừng bạn lên cấp 4! XP +700 | Phân cấp: <b>" + (phancap || "Tự do") + "</b>";
xp += 700;
document.getElementById("intro-box").innerHTML = introHtml;

// --- CHUẨN BỊ TRẬN CHIẾN ---
level = 5;
var health = level + 100;
var maxHeroHp = health;
console.log(strength);
console.log(agility);
console.log(intel);

var dragonHealth = 600;
var maxDragonHp = dragonHealth;
var dragonStr = 100;
var dragonAgi = 15;
var dragonInt = 80;

document.getElementById("hero-title").innerText = "🦸‍♂️ " + name + " (" + (phancap || "Anh Hùng") + ")";
document.getElementById("hero-stats").innerText = "STR: " + strength + " | AGI: " + agility + " | INT: " + intel;
updateArenaUI(maxHeroHp, maxDragonHp);

// --- GIỮ NGUYÊN VÒNG LẶP WHILE DIỆT RỒNG (BÀI TẬP 5) ---
var gameContinue = true;
while (gameContinue) {
    // Anh hùng tấn công!
    var heroHit = Math.random() * 100 > dragonAgi;
    if (heroHit) {
        dragonHealth = dragonHealth - strength;
        playSound("hit");
        addLog("⚔️ TRẢM LONG! Bạn gây sát thương " + strength + " điểm cho Rồng!", "dmg");
        updateArenaUI(maxHeroHp, maxDragonHp);
        alert('TRẢM LONG! Bạn gây sát thương ' + strength + ' điểm cho Rồng!');

        var heroCritical = Math.random() * 100 < intel;
        if (heroCritical) {
            dragonHealth = dragonHealth - strength * 2;
            playSound("crit");
            addLog("💥 CHÍ MẠNG! Bạn gây thêm " + (strength * 2) + " sát thương chí mạng!", "crit");
            updateArenaUI(maxHeroHp, maxDragonHp);
            alert('CHÍ MẠNG! Bạn gây sát thương chí mạng thêm ' + strength * 2 + ' điểm cho Rồng!');
        }
    } else {
        playSound("dodge");
        addLog("💨 XÍ HỤT! Rồng đã lượn tránh được đòn tấn công của Bạn!", "dodge");
        alert('XÍ HỤT! Rồng đã lượn tránh được đòn tấn công của Bạn!');
    }

    // Rồng tấn công!
    var dragonHit = Math.random() * 100 > agility;
    if (dragonHealth <= 0) {
        gameContinue = false;
        playSound("win");
        addLog("🏆 CHIẾN THẮNG!!! Bạn đã đạt danh hiệu Dũng sĩ diệt Rồng! Lên cấp 6! XP +600", "win");
        updateArenaUI(maxHeroHp, maxDragonHp);
        alert('CHIẾN THẮNG!!! Chúc mừng bạn đã chiến thắng!!!');
    } else {
        if (dragonHit) {
            health = health - dragonStr;
            playSound("hit");
            addLog("🔥 HỎA CẦU! Rồng gây sát thương " + dragonStr + " điểm cho Bạn!", "dmg");
            updateArenaUI(maxHeroHp, maxDragonHp);
            alert('HỎA CẦU! Rồng gây sát thương ' + dragonStr + ' điểm cho Bạn!');

            var dragonCritical = Math.random() * 100 < dragonInt;
            if (dragonCritical) {
                health = health - dragonStr * 2;
                playSound("crit");
                addLog("☠️ CHÍ MẠNG! Rồng gây thêm " + (dragonStr * 2) + " sát thương chí mạng!", "crit");
                updateArenaUI(maxHeroHp, maxDragonHp);
                alert('CHÍ MẠNG! Rồng gây sát thương chí mạng thêm ' + dragonStr * 2 + ' điểm cho Bạn!');
            }
        } else {
            playSound("dodge");
            addLog("🛡️ XÍ HỤT! Bạn đã tránh được đòn tấn công từ Rồng!", "dodge");
            alert('XÍ HỤT! Bạn đã tránh được đòn tấn công từ Rồng!');
        }
    }

    // Kiểm tra xem Anh Hùng có bị nướng?!
    if (health <= 0) {
        gameContinue = false;
        playSound("lose");
        addLog("💀 THẤT BẠI!!! Bạn đã có tên trên menu món tối của Rồng: Hiệp sĩ nướng lá lốt!", "dmg");
        updateArenaUI(maxHeroHp, maxDragonHp);
        alert('THẤT BẠI!!! Chúc mừng bạn đã có tên trên menu món tối của Rồng: Hiệp sĩ nướng lá lốt!');
    }
}