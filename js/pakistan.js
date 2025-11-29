// Monument descriptions map
const monumentData = {
  "Noor Mahal": {
    title: "Noor Mahal (Bahawalpur)",
    desc: "Noor Mahal, built in 1872 by Nawab Sadiq Muhammad Khan IV, is a stunning Italian-Islamic style palace in Bahawalpur. Its grand architecture, royal furniture, secret tunnels, chandeliers, and historic artifacts reflect the luxurious lifestyle of the Nawabs. The palace resembles European castles and is considered one of Pakistan’s most beautiful royal monuments."
  },
  "Faisal Mosque": {
    title: "Faisal Mosque (Islamabad)",
    desc: "The Faisal Mosque is Pakistan’s largest and most iconic mosque, gifted by King Faisal of Saudi Arabia. Designed by Turkish architect Vedat Dalokay, it features a unique desert-tent inspired structure with sharp, modern lines. Without traditional domes, it represents modern Islamic architecture and can accommodate tens of thousands of worshippers."
  },
  "Quaid-e-Azam Mausoleum": {
    title: "Quaid-e-Azam Mausoleum (Karachi)",
    desc: "The Mausoleum of Quaid-e-Azam is the final resting place of Muhammad Ali Jinnah, the founder of Pakistan. Built with white marble and a striking cubic design, the mausoleum symbolizes honor and national pride. Its peaceful gardens and monumental presence make it one of Karachi’s most important landmarks."
  },
  "Mohatta Palace": {
    title: "Mohatta Palace (Karachi)",
    desc: "Mohatta Palace was constructed in 1927 by Shivratan Mohatta as a luxurious summer residence. Built from pink Jodhpur stone and yellow Gizri stone, it showcases ornate carvings and domes. Today it functions as a museum hosting cultural exhibits and art shows."
  },
  "Makli Necropolis": {
    title: "Makli Necropolis (Thatta)",
    desc: "Makli Necropolis is one of the world’s largest burial sites, covering several square kilometers. It contains intricately carved tombs of rulers, saints and scholars from the 14th–18th centuries. The site’s sandstone masonry, calligraphy and ornamentation have earned it UNESCO World Heritage status."
  },
  "Shah Jahan Mosque": {
    title: "Shah Jahan Mosque (Thatta)",
    desc: "Built by Emperor Shah Jahan in the mid-17th century, this mosque is renowned for its exquisite blue tile work, geometric patterns and remarkable acoustics. With numerous domes and intricate calligraphy, it is a masterpiece of Mughal architecture."
  },
  "Taxila Ruins": {
    title: "Taxila Ruins (Punjab)",
    desc: "Taxila was a major center of the ancient Gandhara civilization and a hub for Buddhist learning. The site includes stupas, monasteries, and archaeological remains that show Greek, Persian and Indian influences. Key monuments include Dharmarajika Stupa and the ruins of Sirkap."
  },
  "Takht-i-Bahi": {
    title: "Takht-i-Bahi Monastery (Mardan)",
    desc: "Takht-i-Bahi is a remarkably well-preserved 1st-century Buddhist monastic complex. Perched on a hill, it contains meditation cells, assembly halls and stupas, illustrating Gandharan religious life and architectural planning."
  },
  "Bala Hissar Fort": {
    title: "Bala Hissar Fort (Peshawar)",
    desc: "Bala Hissar Fort has stood as a strategic fortress and royal residence for centuries. Modified by successive rulers, it overlooks Peshawar and reflects a layered history of military architecture and governance."
  },
  "Katas Raj Temples": {
    title: "Katas Raj Temples (Chakwal)",
    desc: "The Katas Raj Temples form an ancient Hindu complex built around a sacred pond. The site is associated with Hindu mythology and has long been a pilgrimage destination, featuring carved stone temples and historic shrines."
  },
  "Hiran Minar": {
    title: "Hiran Minar (Sheikhupura)",
    desc: "Hiran Minar was built by Emperor Jahangir in memory of his beloved deer Mansraj. The complex includes a tall tower, water tank and a baradari pavilion — a tranquil example of Mughal-era memorial architecture."
  },
  "Chaukhandi Tombs": {
    title: "Chaukhandi Tombs (Karachi outskirts)",
    desc: "The Chaukhandi Tombs are an early Islamic graveyard known for elaborately carved sandstone tombs featuring geometric and floral motifs. They represent the local carving traditions of Sindh and Baluchistan."
  },
  "Altit Fort": {
    title: "Altit Fort (Hunza)",
    desc: "Altit Fort is over 900 years old and preserves the architectural traditions of the Hunza valley. Restored in recent decades, it exhibits wooden balconies, carved interiors and historical artifacts of the local rulers."
  },
  "Baltit Fort": {
    title: "Baltit Fort (Hunza)",
    desc: "Baltit Fort, with more than 700 years of history, sits above Karimabad and shows Tibetan architectural influences. Restorations have preserved its royal chambers, carved woodwork and panoramic terraces."
  }
};

// Show modal with monument details
function showMonumentDetails(key) {
  const data = monumentData[key];
  if (!data) return;
  const modalTitle = document.getElementById('monumentModalLabel');
  const modalBody = document.getElementById('monumentModalBody');
  modalTitle.textContent = data.title;
  modalBody.innerHTML = `<p class="mb-0">${data.desc}</p>`;
  // Set download button to use same key
  document.getElementById('downloadFromModal').onclick = function () {
    downloadDescription(key);
  };
  // Show bootstrap modal
  const modalEl = new bootstrap.Modal(document.getElementById('monumentModal'));
  modalEl.show();
}

// Download description as text file
function downloadDescription(key) {
  const data = monumentData[key];
  if (!data) return alert('Description not found.');
  const text = `${data.title}\n\n${data.desc}`;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  // safe filename
  const safeName = data.title.replace(/[^a-z0-9_\-\. ]/gi, '_');
  a.download = safeName + '.txt';
  document.body.appendChild(a);
  a.click();
  URL.revokeObjectURL(url);
  a.remove();
}



