// Admin Dashboard Functionality
class AdminDashboard {
    constructor() {
        this.tabButtons = document.querySelectorAll('.tab-button');
        this.tabContents = document.querySelectorAll('.tab-content');
        this.filterSelect = document.querySelector('.filter-select');
        this.init();
    }

    init() {
        this.setupTabNavigation();
        if (this.filterSelect) {
            this.filterSelect.addEventListener('change', (e) => this.filterApplications(e));
        }
    }

    setupTabNavigation() {
        this.tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.getAttribute('data-tab');
                this.switchTab(tabName);
            });
        });
    }

    switchTab(tabName) {
        // Hide all tabs
        this.tabContents.forEach(content => {
            content.classList.remove('active');
        });

        // Remove active class from all buttons
        this.tabButtons.forEach(button => {
            button.classList.remove('active');
            button.setAttribute('aria-selected', 'false');
        });

        // Show selected tab
        const activeTab = document.getElementById(tabName);
        if (activeTab) {
            activeTab.classList.add('active');
        }

        // Highlight active button
        const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeButton) {
            activeButton.classList.add('active');
            activeButton.setAttribute('aria-selected', 'true');
        }
    }

    filterApplications(event) {
        const status = event.target.value;
        const rows = document.querySelectorAll('#applications tbody tr');

        rows.forEach(row => {
            if (!status) {
                row.style.display = '';
            } else {
                const statusCell = row.querySelector('.badge');
                const rowStatus = statusCell.textContent.toLowerCase();
                row.style.display = rowStatus.includes(status) ? '' : 'none';
            }
        });
    }
}

// Table Action Handlers
document.addEventListener('DOMContentLoaded', () => {
    // Initialize dashboard
    new AdminDashboard();

    // Handle edit buttons
    document.querySelectorAll('.btn-action.edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            alert('Edit functionality would be implemented here');
        });
    });

    // Handle delete buttons
    document.querySelectorAll('.btn-action.delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (confirm('Are you sure you want to delete this item?')) {
                alert('Item deleted successfully');
            }
        });
    });

    // Handle approve buttons
    document.querySelectorAll('.btn-action.approve').forEach(btn => {
        btn.addEventListener('click', (e) => {
            alert('Application approved successfully');
        });
    });

    // Handle reject buttons
    document.querySelectorAll('.btn-action.reject').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (confirm('Are you sure you want to reject this application?')) {
                alert('Application rejected');
            }
        });
    });

    // Handle view buttons
    document.querySelectorAll('.btn-action.view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            alert('View full application details');
        });
    });

    // Handle revoke buttons
    document.querySelectorAll('.btn-action.revoke').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (confirm('Are you sure you want to revoke this approval?')) {
                alert('Approval revoked');
            }
        });
    });

    // Handle add buttons
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const text = btn.textContent.trim();
            if (text.includes('Add')) {
                alert('Add functionality would open a form');
            }
        });
    });
});
