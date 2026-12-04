const projects = ['Responsive Registration Form', 'Client Side Validation', 'Interactive Survey', 'MERN CRUD Application'];
document.getElementById('projects').innerHTML = projects.map((p) => `<li>${p}</li>`).join('');
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('greetBtn').onclick = () => {
  const n = document.getElementById('who').value.trim();
  document.getElementById('greeting').textContent = n ? `Welcome, ${n}!` : 'Please enter your name.';
};

const saved = localStorage.getItem('theme');
if (saved === 'dark') document.body.classList.add('dark');
document.getElementById('theme').onclick = () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
};
