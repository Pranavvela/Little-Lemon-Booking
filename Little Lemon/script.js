document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    const confirmationModal = document.getElementById('confirmationModal');
    const closeModal = document.getElementById('closeModal');
    
    // Set min date to today
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    document.getElementById('date').min = `${yyyy}-${mm}-${dd}`;
    
    // Handle form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const guests = document.getElementById('guests').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const occasion = document.getElementById('occasion').value;
        
        // Format date
        const dateObj = new Date(date);
        const formattedDate = dateObj.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric' 
        });
        
        // Format time
        let formattedTime = '';
        const timeParts = time.split(':');
        let hours = parseInt(timeParts[0]);
        const minutes = timeParts[1];
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        formattedTime = `${hours}:${minutes} ${ampm}`;
        
        // Display confirmation
        document.getElementById('confName').textContent = name;
        document.getElementById('confDateTime').textContent = `${formattedDate} at ${formattedTime}`;
        document.getElementById('confGuests').textContent = guests === '9' 
            ? '9+ people' 
            : `${guests} ${guests === '1' ? 'person' : 'people'}`;
        document.getElementById('confNumber').textContent = `LL-${Math.floor(Math.random() * 1000000)}`;
        
        if (occasion) {
            document.getElementById('confOccasion').innerHTML = `<strong>Occasion:</strong> ${occasion}`;
        } else {
            document.getElementById('confOccasion').innerHTML = '';
        }
        
        confirmationModal.style.display = 'flex';
        
        // Reset form
        bookingForm.reset();
    });
    
    // Close modal
    closeModal.addEventListener('click', function() {
        confirmationModal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    confirmationModal.addEventListener('click', function(e) {
        if (e.target === confirmationModal) {
            confirmationModal.style.display = 'none';
        }
    });
});
