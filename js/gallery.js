document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = Array.from(document.querySelectorAll('.masonry-item'));
    let currentIndex = 0;

    // Create Advanced Lightbox
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'fixed inset-0 bg-black/95 z-[100] hidden flex items-center justify-center p-4 md:p-12';
    lightbox.innerHTML = `
        <div class="relative w-full h-full flex items-center justify-center">
            <!-- Close Button -->
            <button class="close-btn absolute top-0 right-0 text-white/50 hover:text-gold transition-colors z-[110]">
                <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>

            <!-- Navigation -->
            <button class="nav-btn prev-btn absolute left-0 top-1/2 -translate-y-1/2 lightbox-nav z-[110]">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            <button class="nav-btn next-btn absolute right-0 top-1/2 -translate-y-1/2 lightbox-nav z-[110]">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </button>

            <!-- Content -->
            <div class="max-w-5xl w-full h-full flex flex-col items-center justify-center pointer-events-none">
                <img src="" class="max-w-full max-h-[80vh] object-contain shadow-2xl rounded-lg pointer-events-auto transition-all duration-500">
                <div class="mt-6 text-center pointer-events-auto">
                    <span class="category-tag text-gold text-xs uppercase tracking-widest font-bold"></span>
                    <h3 class="item-title text-2xl md:text-3xl font-bold mt-2"></h3>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');
    const categoryTag = lightbox.querySelector('.category-tag');
    const itemTitle = lightbox.querySelector('.item-title');

    const updateLightbox = (index) => {
        currentIndex = index;
        const item = galleryItems[currentIndex];
        const img = item.querySelector('img');
        const title = item.querySelector('h3').textContent;
        const category = item.dataset.category;

        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.src = img.src;
            categoryTag.textContent = category;
            itemTitle.textContent = title;
            lightboxImg.style.opacity = '1';
        }, 200);
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            updateLightbox(index);
            lightbox.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeLightbox = () => {
        lightbox.classList.add('hidden');
        document.body.style.overflow = 'auto';
    };

    const nextImage = () => {
        let nextIndex = (currentIndex + 1) % galleryItems.length;
        // Skip hidden items if filtered
        while (galleryItems[nextIndex].classList.contains('hidden')) {
            nextIndex = (nextIndex + 1) % galleryItems.length;
        }
        updateLightbox(nextIndex);
    };

    const prevImage = () => {
        let prevIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        // Skip hidden items if filtered
        while (galleryItems[prevIndex].classList.contains('hidden')) {
            prevIndex = (prevIndex - 1 + galleryItems.length) % galleryItems.length;
        }
        updateLightbox(prevIndex);
    };

    lightbox.addEventListener('click', (e) => {
        if (e.target.closest('.close-btn') || e.target === lightbox) closeLightbox();
        if (e.target.closest('.next-btn')) nextImage();
        if (e.target.closest('.prev-btn')) prevImage();
    });

    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

    // Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach(b => {
                b.classList.remove('bg-gold', 'text-black');
                b.classList.add('border-gold/30', 'text-gold');
            });
            btn.classList.add('bg-gold', 'text-black');
            btn.classList.remove('border-gold/30', 'text-gold');

            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
});
