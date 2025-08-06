document.addEventListener('DOMContentLoaded', () => {
    // === Menu Filtering Functionality ===
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' class to the clicked button
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            menuItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block'; // Show the item
                } else {
                    item.style.display = 'none'; // Hide the item
                }
            });
        });
    });

    // === Reservation Form Functionality ===
    const reservationForm = document.getElementById('reservation-form');
    const confirmationMessage = document.getElementById('confirmation-message');

    reservationForm.addEventListener('submit', (event) => {
        // Prevent the default form submission (page reload)
        event.preventDefault();

        // Simulate form validation (for a real project, this would be more robust)
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;

        if (name && email && date && time && guests) {
            // Simulate a successful submission
            console.log('Reservation Details:', { name, email, date, time, guests });

            // Hide the form and show the confirmation message
            reservationForm.style.display = 'none';
            confirmationMessage.style.display = 'block';
        } else {
            alert('Please fill in all the required fields.');
        }
    });
});
