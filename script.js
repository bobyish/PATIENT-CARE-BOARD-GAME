// 1. LETAK DI SINI (Paling atas)
const masterQuestions = [
  // --- SOALAN ASAL (1-29) ---
    { q: "Which of the following is included in assessing a patient’s general condition?", options: ["Blood type", "Posture and movement", "CT scan result"], answer: 1 },
    { q: "What should be checked when assessing an IV line?", options: ["Patient’s age", "IV site dressing condition", "Patient’s religion"], answer: 1 },
    { q: "Which skin colour change indicates jaundice?", options: ["Red", "Pale", "Yellow"], answer: 2 },
    { q: "A fracture bedpan is used for:", options: ["Patients with spinal or hip fractures", "All female patients", "Children under 5"], answer: 0 },
    { q: "What is the priority when patients need to urinate during imaging procedures?", options: ["Ask them to hold it", "Delay the exam", "Provide bedpan/urinal"], answer: 2 },
    { q: "When removing clothing from a patient with an arm injury, remove clothing from the:", options: ["Injured side first", "Uninjured side first", "Both at same time"], answer: 1 },
    { q: "Fever (pyrexia) is temperature:", options: ["Above 38°C", "Exactly 37°C", "Below 35°C"], answer: 0 },
    { q: "Blood pressure is highest in the:", options: ["Veins", "Arteries", "Aorta"], answer: 2 },
    { q: "Before measuring BP, patient should:", options: ["Exercise", "Sit quietly for 5 minutes", "Drink coffee"], answer: 1 },
    { q: "Normal oxygen saturation for healthy individuals is:", options: ["70–80%", "97–99%", "93–95%"], answer: 1 },
    { q: "What is the first step in patient care?", options: ["Diagnosis", "Assessment", "Treatment", "Consultation"], answer: 1 },
    { q: "Which of the following is a sign of infection?", options: ["Fever", "Cold", "Stomach ache", "Cough"], answer: 0 },
    { q: "Which vitals are important for assessing a patient’s condition?", options: ["Blood Pressure", "Heart Rate", "Temperature", "All of the above"], answer: 3 },
    { q: "What should you do before giving medication to a patient?", options: ["Wash your hands", "Ask for allergies", "Check dosage", "All of the above"], answer: 3 },
    { q: "What is the normal body temperature for a human?", options: ["40°C", "37°C", "31°C", "42°C"], answer: 1 },
    { q: "Patient assessment can be done when:", options: ["Patient is asleep only","Patient comes for radiographic examination","Only during emergencies"], answer: 1 },
    { q: "Normal skin colour is best described as:", options: ["Dependent on genetic background","Always pale","Always pink"], answer: 0 },
    { q: "Skin lesions should be assessed using:", options: ["Bare hands","Gloves and flashlight","Thermometer"], answer: 1 },
    { q: "Physiological needs include all EXCEPT:", options: ["Air","Water","Education"], answer: 2 },
    { q: "Essential patient needs mainly focus on:", options: ["Comfort","Life-saving measures","Social interaction"], answer: 1 },
    { q: "Which is a protective need?", options: ["Exercise","Oxygen therapy","Safety and security"], answer: 2 },
    { q: "Patients are allowed to worship according to their:", options: ["Doctor’s decision","Hospital policy only","Personal beliefs"], answer: 2 },
    { q: "A full bladder may cause:", options: ["Difficulty remaining still","Improved imaging","Better cooperation"], answer: 0 },
    { q: "Casts are mainly used to:", options: ["Reduce pain","Improve circulation","Immobilize bones and joints"], answer: 2 },
    { q: "When helping patients dress, radiographers should:", options: ["Leave without explanation","Explain gown orientation","Rush the patient"], answer: 1 },
    { q: "Vital signs indicate:", options: ["Mental health","Physical functioning","Social well-being"], answer: 1 },
    { q: "Vital signs should be monitored when a patient reports:", options: ["Hunger","Dizziness or shortness of breath","Boredom"], answer: 1 },
    { q: "Skin temperature is usually measured using:", options: ["Glass thermometer","Chemical strip","Mercury thermometer"], answer: 1 },
    { q: "Patients should NOT be told you are counting their respiration because:", options: ["They may alter breathing pattern","It is unethical","It causes anxiety"], answer: 0 },

    // --- SOALAN BARU TAMBAHAN (30-50) ---
    { q: "What is the normal pulse rate for an adult?", options: ["40-50 bpm", "60-100 bpm", "120-150 bpm"], answer: 1 },
    { q: "Cyanosis (bluish skin) is a sign of lack of:", options: ["Sugar", "Oxygen", "Iron"], answer: 1 },
    { q: "Which artery is most commonly used to check pulse in the wrist?", options: ["Carotid", "Radial", "Brachial"], answer: 1 },
    { q: "When moving a patient from a wheelchair to the X-ray table, you should:", options: ["Lift by their arms", "Lock the wheelchair wheels", "Ask them to jump"], answer: 1 },
    { q: "The term 'Tachycardia' means:", options: ["Slow heart rate", "Fast heart rate", "Irregular heart rate"], answer: 1 },
    { q: "What is the purpose of 'Informed Consent'?", options: ["To charge money", "To ensure patient understands the procedure", "To keep patient quiet"], answer: 1 },
    { q: "Which of the following is an objective sign?", options: ["Pain level", "Blood pressure reading", "Nausea"], answer: 1 },
    { q: "Standard precautions apply to:", options: ["Only HIV patients", "All patients", "Only surgery patients"], answer: 1 },
    { q: "Hand washing should take at least:", options: ["5 seconds", "20 seconds", "2 minutes"], answer: 1 },
    { q: "A 'Patient Gown' should be tied:", options: ["At the front", "At the back", "No need to tie"], answer: 1 },
    { q: "Diastolic pressure is the _____ number in a BP reading.", options: ["Top (Higher)", "Bottom (Lower)", "Middle"], answer: 1 },
    { q: "What is the best way to identify a patient?", options: ["Ask their room number", "Check their wristband and name", "Ask the person next to them"], answer: 1 },
    { q: "Orthostatic hypotension is a drop in BP when:", options: ["Lying down", "Standing up suddenly", "Sleeping"], answer: 1 },
    { q: "Where should a urinary drainage bag be kept?", options: ["On the patient's lap", "Below the level of the bladder", "Above the level of the bladder"], answer: 1 },
    { q: "The 'ABC' of basic life support stands for:", options: ["Airway, Breathing, Circulation", "Always Be Careful", "Assessment, Blood, Cold"], answer: 0 },
    { q: "A pulse oximeter measures:", options: ["Blood sugar", "Oxygen saturation and pulse", "Body fat"], answer: 1 },
    { q: "Dyspnea means:", options: ["Difficulty swallowing", "Difficulty breathing", "Difficulty walking"], answer: 1 },
    { q: "Which of these is a 'Physical Need' in Maslow's Hierarchy?", options: ["Self-esteem", "Food and Sleep", "Job security"], answer: 1 },
    { q: "What should you do if a patient feels faint?", options: ["Ask them to stand up", "Lower their head or lie them down", "Give them hot coffee"], answer: 1 },
    { q: "The most accurate temperature is usually:", options: ["Axillary (Armpit)", "Oral (Mouth)", "Rectal"], answer: 2 },
    { q: "When lifting a heavy object, you should use your:", options: ["Back muscles", "Leg muscles", "Arm muscles only"], answer: 1 },
// --- TAMBAHAN SOALAN BARU (51 - 70) ---
    { q: "What should you do if a patient's ID band is missing?", options: ["Ask the roommate", "Check with the nurse in charge", "Proceed anyway"], answer: 1 },
    { q: "Which of these is a form of non-verbal communication?", options: ["Speaking clearly", "Eye contact", "Writing a report"], answer: 1 },
    { q: "What is the best way to move a heavy patient?", options: ["Pull by the arms", "Use a sliding board and team effort", "Lift alone"], answer: 1 },
    { q: "When a patient is in a wheelchair, always:", options: ["Leave the brakes off", "Lock the brakes when stationary", "Let them push themselves"], answer: 1 },
    { q: "What does 'NPO' mean in medical terms?", options: ["Normal Pulse Only", "Nothing by Mouth", "No Patient Outside"], answer: 1 },
    { q: "Which of these is a sign of a stroke?", options: ["Facial drooping", "Sneezing", "Earache"], answer: 0 },
    { q: "A 'Sharp Container' is used for:", options: ["Paper waste", "Used needles and blades", "Old medicine"], answer: 1 },
    { q: "What should you do if you spill a chemical in the lab?", options: ["Ignore it", "Report and follow MSDS guidelines", "Clean it with your shirt"], answer: 1 },
    { q: "When performing X-ray on a pregnant patient, we should use:", options: ["No protection", "Lead shielding", "Higher dose"], answer: 1 },
    { q: "The term 'Prone' position means:", options: ["Lying on the back", "Lying face down", "Sitting up"], answer: 1 },
    { q: "Who is responsible for patient safety in the X-ray room?", options: ["The cleaner", "The Radiographer", "The Security Guard"], answer: 1 },
    { q: "What is the normal respiratory rate for an adult?", options: ["5-10 breaths/min", "12-20 breaths/min", "30-40 breaths/min"], answer: 1 },
    { q: "Hand hygiene should be performed:", options: ["Only after the procedure", "Before and after patient contact", "Once a day"], answer: 1 },
    { q: "What color is typically used for 'Biohazard' bags?", options: ["Blue", "Yellow", "Green"], answer: 1 },
    { q: "Which of these is a symptom of hypoglycemia?", options: ["Shaking and sweating", "High fever", "Dry skin"], answer: 0 },
    { q: "The 'Golden Hour' in trauma refers to:", options: ["The first hour after injury", "A time for hospital lunch", "The last hour of shift"], answer: 0 },
    { q: "What is the main purpose of wearing gloves?", options: ["To keep hands warm", "To prevent cross-contamination", "To look professional"], answer: 1 },
    { q: "If a patient falls, your first action is to:", options: ["Run for help", "Assess the patient and stay with them", "Tell them to get up"], answer: 1 },
    { q: "Medical confidentiality means:", options: ["Sharing info with friends", "Keeping patient data private", "Posting cases on Facebook"], answer: 1 },
    { q: "In X-ray, ALARA stands for:", options: ["As Low As Reasonably Achievable", "Always Look At Radiograph Again", "As Long As Radiologist Approves"], answer: 0 }
];


const totalTiles = 40;
let playerPositions = [1, 1, 1, 1];
let playerScores = [100, 100, 100, 100];
let turn = 0;
const playerIcons = ['doctor.png', 'nurse.png', 'patient.png', 'guard.png'];

// SOUNDS - Pastikan fail ni ada dalam folder sounds
const sounds = {
    roll: new Audio('sounds/dice.mp3'),
    correct: new Audio('sounds/correct.mp3'),
    wrong: new Audio('sounds/wrong.mp3'),
    win: new Audio('sounds/win.mp3'),
    // Tambah ini di bahagian atas bersama sounds lain
    siren: new Audio('sounds/siren.mp3'), // Tambah fail siren
    bgm: new Audio('sounds/background-music.mp3')      // Tambah fail muzik latar

};

// 2. Variable asing untuk muzik latar (BGM)
const bgm = new Audio('sounds/background-music.mp3');
bgm.loop = true; 
bgm.volume = 0.1;

// Untuk bunyi efek (SFX), pastikan volume dia lebih kuat (contoh: 0.8 atau 1.0)
sounds.roll.volume = 1.0;
sounds.correct.volume = 1.0;
sounds.wrong.volume = 1.0;

let questions = [...masterQuestions]; // Salin soalan dari masterQuestions

function startGame() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('game-container').style.display = 'block';
    // MAIN MUZIK DI SINI
    bgm.play().catch(e => console.log("Muzik memerlukan interaksi user dahulu"));
    updateUI();
    updateScoreboard();
}

function updateUI() {
    const board = document.getElementById('board');
    board.innerHTML = '';
    for (let i = 1; i <= totalTiles; i++) {
        const tile = document.createElement('div');
        tile.className = 'tile';

        // TAMBAH INI: Check kalau petak 5, 10, atau 15
        if ([5, 10, 15, 20, 25, 30, 35].includes(i)) {
            tile.classList.add('emergency-tile');
        } 

        tile.innerHTML = `<span class="tile-number">${i}</span>`;
        const container = document.createElement('div');
        playerPositions.forEach((pos, idx) => {
            if(pos === i) {
                const img = document.createElement('img');
                img.src = `images/${playerIcons[idx]}`;
                img.className = 'player-icon-small';
                img.onerror = function() { this.replaceWith(["👨‍⚕️","👩‍⚕️","🤒","💂"][idx]); };
                container.appendChild(img);
            }
        });
        tile.appendChild(container);
        board.appendChild(tile);
    }
}

function updateScoreboard() {
    const names = ["Doctor", "Nurse", "Patient", "Guard"];
    playerScores.forEach((score, idx) => {
        const card = document.getElementById(`p${idx+1}-score`);
        card.querySelector('.p-score').innerText = score;
        card.className = (idx === turn) ? 'score-card active-turn' : 'score-card';
    });
    document.getElementById('turn-display').innerText = `Now: ${names[turn]}`;

    function highlightActivePlayer() {
    // Buang glow dari semua player
    document.querySelectorAll('.score-card').forEach(card => card.classList.remove('active-player'));
    // Tambah glow pada player sekarang
    document.getElementById(`p${turn + 1}-score`).classList.add('active-player');
}
}

function openDiceModal() {
    const diceElement = document.getElementById('dice');
    const resultText = document.getElementById('dice-result');
    
    document.getElementById('dice-modal').style.display = 'block';
    diceElement.classList.add('dice-rolling'); // Start animasi shake
    resultText.innerText = "Starting roll...";
    
   

    // Buat animasi nombor bertukar-tukar selama 1.5 saat
    let counter = 0;
    const rollingInterval = setInterval(() => {
        const randomTemp = Math.floor(Math.random() * 6) + 1;
        diceElement.innerText = randomTemp;
        counter++;
    }, 100);

    // Berhenti selepas 1.5 saat
    setTimeout(() => {
        clearInterval(rollingInterval); // Berhenti tukar nombor
        diceElement.classList.remove('dice-rolling'); // Berhenti shake
        
        const finalValue = Math.floor(Math.random() * 6) + 1;
        diceElement.innerText = finalValue; // Nombor sebenar
        diceElement.style.transform = "scale(1.2)"; // Efek "pop" bila berhenti

        // --- LETAK BUNYI DI SINI ---
        // Bunyi akan keluar serentak dengan nombor akhir & efek scale(1.2)
        if(sounds.roll) {
            sounds.roll.currentTime = 0; // Reset ke awal
            sounds.roll.play().catch(e => {}); 
        }
        // ---------------------------
        
        resultText.innerText = `YOU GOT ${finalValue}!`;

        // Tunggu kejap bagi pemain nampak nombor tu, baru buka soalan
        setTimeout(() => {
            diceElement.style.transform = "scale(1.0)";
            document.getElementById('dice-modal').style.display = 'none';
            handleQuestion(finalValue);
        }, 1200);
    }, 1500);
}

function handleQuestion(steps) {
   // 1. Jika soalan habis, isi semula secara automatik tanpa beritahu player
    if (questions.length === 0) {
        console.log("Isi semula soalan..."); // Cukup sekadar log di console
        questions = [...masterQuestions]; 
    }

    // 2. Pilih index soalan secara rawak
    const randomIndex = Math.floor(Math.random() * questions.length);
    const q = questions[randomIndex];

    // 3. Paparkan soalan di Modal
    document.getElementById('question-modal').style.display = 'block';
    document.getElementById('question-text').innerText = q.q;
    
    let html = '';
    q.options.forEach((opt, i) => {
        // Kita hantar randomIndex sekali supaya kita tahu mana satu nak buang nanti
        html += `<button class="opt-btn" onclick="checkAnswer(${i}, ${q.answer}, ${steps}, ${randomIndex})">${opt}</button>`;
    });
    document.getElementById('options-container').innerHTML = html;
}

function checkAnswer(sel, corr, steps,qIndex) {
    document.getElementById('question-modal').style.display = 'none';

    // Jika qIndex tidak sampai, fungsi akan error di sini
    if (qIndex !== undefined) {
        questions.splice(qIndex, 1); 
    }
  
    
    // Check kalau pemain berada di petak kecemasan (5, 10, 15)
    const currentPos = playerPositions[turn];
    const isEmergency = [5, 10, 15,20,25,30,35].includes(currentPos); 

    if(sel === corr) {
        sounds.correct.play().catch(e => {});
        alert("YAY! LETS MOVE FORWARD!");
        movePlayer(steps);
    } else {

      // --- LOGIK EMERGENCY (LAMPU + SIREN) ---
        if (isEmergency) {
            // 1. Lampu Kelip
            const overlay = document.getElementById('emergency-overlay');
            if(overlay) {
                overlay.classList.add('flash-animation');
                setTimeout(() => {
                    overlay.classList.remove('flash-animation');
                }, 4000); // Kita panjangkan sikit jadi 4 saat
            }

            // 2. Bunyi Siren
            if(sounds.siren) {
                sounds.siren.currentTime = 0;
                sounds.siren.play().catch(e => {});
                // Berhenti siren selepas 4 saat supaya tak bingit
                setTimeout(() => {
                    sounds.siren.pause();
                }, 4000);
            }
            } else {
        // --- BAHAGIAN YANG DIBAIKI ---
        if(sounds.wrong) {
            sounds.wrong.currentTime = 0; // Reset bunyi ke saat ke-0
            sounds.wrong.play().catch(e => {}); // Mainkan bunyi DULU
        }
      }

        // --- EFEK LAMPU MERAH KELIP (Hanya jika di petak kecemasan) ---
        if (isEmergency) {
            const overlay = document.getElementById('emergency-overlay');
            if(overlay) {
                overlay.classList.add('flash-animation');
                setTimeout(() => {
                    overlay.classList.remove('flash-animation');
                }, 3000); // Kelip selama 3 saat
            }
        }

        // Logik penalti markah
        let penalty = isEmergency ? 20 : 10; 
        playerScores[turn] -= penalty;
         updateScoreboard();
        
        // Beri sedikit delay (100ms) supaya bunyi sempat keluar sebelum alert muncul
        setTimeout(() => {
            if(isEmergency) {
                alert(`SUPRISE! YOU ARE IN EMERGENCY BOX. DOUBLE PENALTY: -${penalty}% `);
            } else {
                alert(`OH NO! YOUR MARKS WENT DOWNHILL -${penalty}%.`);
            }
            
         
           
            document.getElementById('question-modal').style.display = 'none';
            endTurn();
        }, 100);
      }
    }
  

async function movePlayer(steps) {
    for(let i=0; i<steps; i++) {
        if(playerPositions[turn] <totalTiles) {
            playerPositions[turn]++;
            updateUI();
            await new Promise(r => setTimeout(r, 400));
        }
    }
    // 2. SEMAK JIKA PEMAIN SAMPAI KE PENAMAT (Petak 40)
    if (playerPositions[turn] >= totalTiles) {
        playerPositions[turn] = totalTiles; // Kunci di petak 40
        updateUI();

        // Bunyi Menang
        if(sounds.win) sounds.win.play().catch(e => {});
        if(sounds.bgm) sounds.bgm.pause();
        
        // 1. Confetti Meriah
        try {
            const duration = 5 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1100 };

            function randomInRange(min, max) { return Math.random() * (max - min) + min; }

            const interval = setInterval(function() {
                const timeLeft = animationEnd - Date.now();
                if (timeLeft <= 0) return clearInterval(interval);
                const particleCount = 50 * (timeLeft / duration);
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
            }, 250);
        } catch (err) {
            console.log("Confetti error, but game continues");
        }

        // --- 2. BUKA REPORT CARD (MODAL) ---
    // Guna kod ni untuk paksa modal keluar
    setTimeout(() => {
       // A. KIRA MARKAH & SUSUN RANKING DULU
            // Pastikan nama function ni sama dengan yang awak guna untuk buat senarai ranking tu
            if (typeof updateVictoryModal === "function") {
                updateVictoryModal(); 
            } else if (typeof showVictoryModal === "function") {
                showVictoryModal();
            }

            // B. BARU TUNJUK MODAL
            const victoryModal = document.getElementById('victory-modal');
            if (victoryModal) {
                victoryModal.style.display = 'flex';
            }
    }, 1000); // Delay 1 saat bagi confetti meletup dulu

    return; 
}
    else {
        endTurn();
    }
}



function endTurn() {
    turn = (turn + 1) % 4;
    updateScoreboard();
}

function celebrate() {
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2ecc71', '#ffffff', '#3498db']
    });
}
