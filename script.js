document.addEventListener('DOMContentLoaded', () => {
  fetch('/api/today')
    .then(response => response.json())
    .then(data => {
      document.getElementById('today-date').textContent = data.date;
    })
    .catch(error => console.error('Error fetching today\'s date:', error));

  fetch('/api/shows')
    .then(response => response.json())
    .then(shows => {
      const showsList = document.getElementById('shows-list');
      shows.forEach(show => {
        const li = document.createElement('li');
        li.textContent = `${show.title} - ${show.genre}`;
        showsList.appendChild(li);
      });
    })
    .catch(error => console.error('Error fetching shows:', error));
});