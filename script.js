// Data Tim Finalis LKTI MATICS 2026
const teamsData = [
    {
        id: "KTI-011",
        name: "Universitas Hasanuddin",
        university: "Universitas Hasanuddin",
        logo: "logos/unhas.png",
        points: 88,
        members: ["Ahmad Rizky Pratama", "Siti Nurhaliza", "Budi Santoso"]
    },
    {
        id: "KTI-044",
        name: "Universitas Hasanuddin",
        university: "Universitas Hasanuddin",
        logo: "logos/itb.png",
        points: 0,
        members: ["Dewi Anggraini", "Reza Firmansyah", "Putri Wulandari"]
    },
    {
        id: "LKTI-003",
        name: "Universitas Gadjah Mada",
        university: "UGM",
        logo: "logos/ugm.png",
        points: 0,
        members: ["Fajar Nugroho", "Anisa Rahmawati", "Dimas Prasetyo"]
    },
    {
        id: "LKTI-004",
        name: "Institut Teknologi Sepuluh Nopember",
        university: "ITS",
        logo: "logos/its.png",
        points: 0,
        members: ["Rina Kusuma", "Hendri Wijaya", "Maya Sari"]
    },
    {
        id: "LKTI-005",
        name: "Universitas Brawijaya",
        university: "UB",
        logo: "logos/ub.png",
        points: 0,
        members: ["Yoga Aditya", "Fitri Handayani", "Andi Permana"]
    },
    {
        id: "LKTI-006",
        name: "Universitas Airlangga",
        university: "UNAIR",
        logo: "logos/unair.png",
        points: 0,
        members: ["Nadia Safitri", "Rizal Hidayat", "Wulan Pertiwi"]
    },
    {
        id: "LKTI-007",
        name: "Universitas Padjadjaran",
        university: "UNPAD",
        logo: "logos/unpad.png",
        points: 0,
        members: ["Kevin Susanto", "Lestari Dewi", "Irfan Maulana"]
    },
    {
        id: "LKTI-008",
        name: "Universitas Diponegoro",
        university: "UNDIP",
        logo: "logos/undip.png",
        points: 0,
        members: ["Sari Indah", "Wahyu Pratama", "Citra Amelia"]
    },
    {
        id: "LKTI-009",
        name: "Universitas Hasanuddin",
        university: "UNHAS",
        logo: "logos/unhas.png",
        points: 0,
        members: ["Bayu Saputra", "Ratna Sari", "Hendra Gunawan"]
    },
    {
        id: "LKTI-010",
        name: "Universitas Sebelas Maret",
        university: "UNS",
        logo: "logos/uns.png",
        points: 0,
        members: ["Dina Marlina", "Agus Setiawan", "Novi Rahayu"]
    }
];

// Maksimum poin untuk progress bar
const MAX_POINTS = 1000;

// Fungsi untuk membuat card tim
function createTeamCard(team, rank) {
    const progressPercentage = (team.points / MAX_POINTS) * 100;

    const rankClass = rank <= 3 ? `rank-${rank}` : '';

    const card = document.createElement('div');
    card.className = `team-card ${rankClass}`;
    card.style.animationDelay = `${rank * 0.1}s`;

    card.innerHTML = `
        <div class="card-header">
            <div class="rank-badge">${rank}</div>
            <img src="${team.logo}" alt="${team.university}" class="university-logo" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%231a1a3a%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 font-size=%2230%22 text-anchor=%22middle%22 fill=%22%2300f0ff%22>${team.university.substring(0, 2)}</text></svg>'">
            <div class="team-info">
                <div class="team-id">${team.id}</div>
                <div class="team-name" title="${team.name}">${team.university}</div>
            </div>
        </div>
        
        <div class="score-section">
            <div class="score-display">
                <div class="score-label">Points</div>
                <div class="score-value">${team.points}</div>
            </div>
            <div class="progress-container">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 0%;" data-target="${progressPercentage}"></div>
                </div>
                <div class="progress-text">${progressPercentage.toFixed(1)}% dari ${MAX_POINTS}</div>
            </div>
        </div>
        
        <div class="members-section">
            <div class="members-label">Anggota Tim</div>
            <div class="members-list">
                ${team.members.map(member => `
                    <div class="member">
                        <span class="member-icon"></span>
                        <span class="member-name" title="${member}">${member}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    return card;
}

// Fungsi untuk mengurutkan tim berdasarkan poin
function sortTeamsByPoints(teams) {
    return [...teams].sort((a, b) => b.points - a.points);
}

// Fungsi untuk render scoreboard
function renderScoreboard() {
    const grid = document.querySelector('.scoreboard-grid');
    grid.innerHTML = '';

    const sortedTeams = sortTeamsByPoints(teamsData);

    sortedTeams.forEach((team, index) => {
        const card = createTeamCard(team, index + 1);
        grid.appendChild(card);
    });

    // Animate progress bars setelah render
    setTimeout(() => {
        document.querySelectorAll('.progress-fill').forEach(bar => {
            const target = bar.getAttribute('data-target');
            bar.style.width = `${target}%`;
        });
    }, 100);
}

// Fungsi untuk membuat partikel
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.animationDuration = `${6 + Math.random() * 4}s`;
        container.appendChild(particle);
    }
}

// Fungsi untuk update poin secara real-time (simulasi)
function simulateLiveUpdate() {
    setInterval(() => {
        // Random update untuk simulasi
        const randomTeamIndex = Math.floor(Math.random() * teamsData.length);
        const randomPointChange = Math.floor(Math.random() * 10) - 3; // -3 to +6 points

        teamsData[randomTeamIndex].points = Math.max(0, Math.min(MAX_POINTS,
            teamsData[randomTeamIndex].points + randomPointChange));

        renderScoreboard();
    }, 10000); // Update setiap 10 detik
}

// Inisialisasi
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    renderScoreboard();

    // Uncomment baris berikut untuk mengaktifkan simulasi live update
    // simulateLiveUpdate();
});

// Animasi entrance untuk cards
const style = document.createElement('style');
style.textContent = `
    .team-card {
        animation: cardEntrance 0.6s ease-out forwards;
        opacity: 0;
        transform: translateY(20px);
    }
    
    @keyframes cardEntrance {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
