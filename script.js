document.addEventListener('DOMContentLoaded', () => {
    const navBtns = document.querySelectorAll('.nav-btn');
    const views = document.querySelectorAll('.view-section');
    const ctaBtns = document.querySelectorAll('[data-navigate]');

    /**
     * Switch between views based on target ID
     * @param {string} targetId - ID of the section to show
     */
    function switchView(targetId) {
        // Update nav active state
        navBtns.forEach(btn => {
            if (btn.dataset.target === targetId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update views visibility
        views.forEach(view => {
            if (view.id === targetId) {
                view.classList.add('active');
            } else {
                view.classList.remove('active');
            }
        });
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Handle navbar clicks
    navBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const target = btn.dataset.target;
            if (target) {
                switchView(target);
            }
        });
    });

    // Handle call-to-action button clicks spanning across views
    ctaBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const target = btn.dataset.navigate;
            if (target) {
                switchView(target);
            }
        });
    });

    // Handle simple interactions for tasks in the dashboard
    const taskBtns = document.querySelectorAll('.task-item .primary-btn');
    taskBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Give user feedback that task was accepted
            this.innerText = 'Accepted!';
            this.style.background = 'var(--success)';
            this.style.boxShadow = 'none';
            this.disabled = true;
            
            // Fade out the accepted task slightly to indicate action
            setTimeout(() => {
                const taskItem = this.closest('.task-item');
                if (taskItem) {
                    taskItem.style.opacity = '0.5';
                }
            }, 800);
        });
    });

    // Sidebar menu interactions (mock functionality)
    const sideMenuBtns = document.querySelectorAll('.side-menu li');
    sideMenuBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            sideMenuBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
});