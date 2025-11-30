let allUsers = [];
let filteredUsers = [];
let currentFilter = 'all';

// Fetch users data from API
async function fetchUsers() {
    try {
        const response = await fetch('/api/users');
        const data = await response.json();

        if (data.success && data.users) {
            allUsers = data.users;
            filteredUsers = allUsers;
            updateStatistics();
            displayUsers();
        } else {
            showNoData();
        }
    } catch (error) {
        console.error('Error fetching users:', error);
        showNoData();
    }
}

// Update statistics
function updateStatistics() {
    const totalUsers = allUsers.length;
    const beginners = allUsers.filter(u => getProfileType(u.score) === 'beginner').length;
    const interested = allUsers.filter(u => getProfileType(u.score) === 'interested').length;
    const experts = allUsers.filter(u => getProfileType(u.score) === 'expert').length;

    document.getElementById('total-users').textContent = totalUsers;
    document.getElementById('total-beginners').textContent = beginners;
    document.getElementById('total-interested').textContent = interested;
    document.getElementById('total-experts').textContent = experts;
}

// Get profile type based on score
function getProfileType(score) {
    if (score <= 2) return 'beginner';
    if (score <= 4) return 'interested';
    return 'expert';
}

// Get profile label in Arabic
function getProfileLabel(score) {
    const type = getProfileType(score);
    const labels = {
        beginner: '🌱 مبتدئ',
        interested: '🔥 مهتم',
        expert: '⭐ خبير'
    };
    return labels[type];
}

// Get profile badge class
function getProfileBadgeClass(score) {
    const type = getProfileType(score);
    return `profile-badge badge-${type}`;
}

// Display users in table
function displayUsers() {
    const tbody = document.getElementById('users-tbody');
    const loading = document.getElementById('loading');
    const noData = document.getElementById('no-data');
    const table = document.getElementById('users-table');

    loading.style.display = 'none';

    if (filteredUsers.length === 0) {
        table.style.display = 'none';
        noData.style.display = 'block';
        return;
    }

    noData.style.display = 'none';
    table.style.display = 'table';

    tbody.innerHTML = '';

    filteredUsers.forEach((user, index) => {
        const row = document.createElement('tr');
        const date = new Date(user.date).toLocaleDateString('ar-EG', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${user.name}</strong></td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td><strong>${user.score}</strong></td>
            <td><span class="${getProfileBadgeClass(user.score)}">${getProfileLabel(user.score)}</span></td>
            <td>${date}</td>
        `;

        tbody.appendChild(row);
    });
}

// Filter by profile type
function filterByProfile(type) {
    currentFilter = type;

    // Update button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Apply filter
    if (type === 'all') {
        filteredUsers = allUsers;
    } else {
        filteredUsers = allUsers.filter(u => getProfileType(u.score) === type);
    }

    // Apply search if active
    const searchTerm = document.getElementById('search-input').value;
    if (searchTerm) {
        applySearch(searchTerm);
    } else {
        displayUsers();
    }
}

// Search functionality
function applySearch(searchTerm) {
    const term = searchTerm.toLowerCase().trim();

    if (!term) {
        displayUsers();
        return;
    }

    filteredUsers = filteredUsers.filter(user => {
        return user.name.toLowerCase().includes(term) ||
            user.email.toLowerCase().includes(term) ||
            user.phone.includes(term);
    });

    displayUsers();
}

// Export to CSV
function exportToCSV() {
    if (filteredUsers.length === 0) {
        alert('لا توجد بيانات للتصدير');
        return;
    }

    // CSV headers (Bilingual: Arabic / English)
    const headers = [
        'Name / الاسم',
        'Email / البريد الإلكتروني',
        'Phone / الهاتف',
        'Score / النقاط',
        'Profile / الملف الشخصي',
        'Date / التاريخ'
    ];

    let csv = headers.join(',') + '\n';

    // CSV data
    filteredUsers.forEach(user => {
        // Format date as YYYY-MM-DD HH:MM for better compatibility
        const date = new Date(user.date);
        const formattedDate = date.toISOString().replace('T', ' ').substring(0, 16);

        // Get profile type in English
        const profileType = getProfileType(user.score);
        const profileMap = {
            'beginner': 'Beginner / مبتدئ',
            'interested': 'Interested / مهتم',
            'expert': 'Expert / خبير'
        };
        const profile = profileMap[profileType];

        // Escape quotes in data and wrap in quotes
        const escapeCsv = (str) => `"${String(str).replace(/"/g, '""')}"`;

        const row = [
            escapeCsv(user.name),
            escapeCsv(user.email),
            escapeCsv(user.phone),
            user.score,
            escapeCsv(profile),
            escapeCsv(formattedDate)
        ];

        csv += row.join(',') + '\n';
    });

    // Create download link with UTF-8 BOM for Excel compatibility
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    const timestamp = new Date().toISOString().split('T')[0];
    link.setAttribute('href', url);
    link.setAttribute('download', `orange_quiz_results_${timestamp}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up
    setTimeout(() => URL.revokeObjectURL(url), 100);
}

// Show no data message
function showNoData() {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('no-data').style.display = 'block';
    document.getElementById('users-table').style.display = 'none';
}

// Search input event listener
document.getElementById('search-input').addEventListener('input', (e) => {
    // Reset to current filter first
    if (currentFilter === 'all') {
        filteredUsers = allUsers;
    } else {
        filteredUsers = allUsers.filter(u => getProfileType(u.score) === currentFilter);
    }

    applySearch(e.target.value);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    fetchUsers();
});
