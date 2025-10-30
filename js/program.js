/* Basic UI interactions: sidebar toggle, filters, project modal, load more, whatsapp prefill */

document.addEventListener('DOMContentLoaded', () => {
  // mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  menuToggle && menuToggle.addEventListener('click', () => {
    sidebar.style.display = sidebar.style.display === 'block' ? '' : 'block';
  });

  // Filtering
  const filters = Array.from(document.querySelectorAll('.filter'));
  const cards = Array.from(document.querySelectorAll('.project-card'));

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if(f === '*' || cat === f) {
          card.style.display = '';
          requestAnimationFrame(()=> card.style.opacity = 1);
        } else {
          card.style.opacity = 0;
          setTimeout(()=> card.style.display = 'none', 300);
        }
      });
    });
  });

  // Project modal logic
  const modal = document.getElementById('projectModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalOpen = document.getElementById('modalOpen');
  const modalContact = document.getElementById('modalContact');
  const modalClose = document.getElementById('modalClose');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.getAttribute('data-img');
      const title = card.getAttribute('data-title');
      const desc = card.getAttribute('data-desc');

      modalImage.src = img;
      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      modalOpen.href = img; // placeholder: could link to case study
      modalContact.href = '#contact';

      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    modalImage.src = '';
  };

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeModal();
  });

  // Load more: clone existing cards as demo
  const loadMore = document.getElementById('loadMore');
  if(loadMore){
    let clicked = 0;
    loadMore.addEventListener('click', (e)=>{
      clicked++;
      const grid = document.getElementById('projectsGrid');
      // for demo: clone first 2 cards each click
      const clones = Array.from(cards.slice(0,2)).map(c => c.cloneNode(true));
      clones.forEach(c=>{
        grid.appendChild(c);
        // rebind click to open modal for new clones
        c.addEventListener('click', () => {
          const img = c.getAttribute('data-img');
          const title = c.getAttribute('data-title');
          const desc = c.getAttribute('data-desc');
          modalImage.src = img;
          modalTitle.textContent = title;
          modalDesc.textContent = desc;
          modal.setAttribute('aria-hidden','false');
          document.body.style.overflow = 'hidden';
        });
      });
      if(clicked >= 3) loadMore.textContent = 'No hay más';
    });
  }

  // WhatsApp prefill from form
  const orderForm = document.getElementById('orderForm');
  const sendWpBtn = document.getElementById('sendWhatsapp');
  if(sendWpBtn && orderForm){
    sendWpBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      const form = orderForm;
      const name = encodeURIComponent(form.name.value || '');
      const service = encodeURIComponent(form.service.value || '');
      const message = encodeURIComponent(form.message.value || '');
      const phone = '1234567890'; // reemplaza por tu número sin + ni espacios (ej: 18091234567)
      const text = `Hola! Soy ${name}. Quiero un servicio de ${service}. Detalles: ${message}`;
      const url = `https://wa.me/${phone}?text=${text}`;
      window.open(url, '_blank');
    });
  }

});
