/* ==========================================================================
   ARTIFU AURA - INTERACTION LOGIC (VANILLA JS)
   ========================================================================== */

// --- 1. Comprehensive Database of 22 Frame Sizes ---
const FRAME_DATABASE = [
    { size: '2x2', w: 2, h: 2, retail: 80, wholesale: 40, courier: 50, packing: 10 },
    { size: '4x4', w: 4, h: 4, retail: 100, wholesale: 50, courier: 50, packing: 10 },
    { size: '6x4', w: 6, h: 4, retail: 150, wholesale: 60, courier: 50, packing: 15 },
    { size: '6x8', w: 6, h: 8, retail: 250, wholesale: 80, courier: 50, packing: 20 },
    { size: '10x8', w: 10, h: 8, retail: 320, wholesale: 120, courier: 60, packing: 25 },
    { size: '6x12', w: 6, h: 12, retail: 300, wholesale: 130, courier: 60, packing: 30 },
    { size: '12x8', w: 12, h: 8, retail: 350, wholesale: 130, courier: 60, packing: 30 },
    { size: '10x12', w: 10, h: 12, retail: 450, wholesale: 170, courier: 80, packing: 40 },
    { size: '12x12', w: 12, h: 12, retail: 500, wholesale: 240, courier: 90, packing: 40 },
    { size: '10x15', w: 10, h: 15, retail: 600, wholesale: 250, courier: 100, packing: 50 },
    { size: '12x15', w: 12, h: 15, retail: 700, wholesale: 300, courier: 100, packing: 50 },
    { size: '12x18', w: 12, h: 18, retail: 800, wholesale: 320, courier: 100, packing: 50 },
    { size: '12x24', w: 12, h: 24, retail: 1200, wholesale: 500, courier: 150, packing: 60 },
    { size: '16x20', w: 16, h: 20, retail: 1400, wholesale: 700, courier: 200, packing: 70 },
    { size: '16x24', w: 16, h: 24, retail: 1700, wholesale: 900, courier: 200, packing: 80 },
    { size: '20x24', w: 20, h: 24, retail: 1700, wholesale: 1100, courier: 230, packing: 90 },
    { size: '20x30', w: 20, h: 30, retail: 2500, wholesale: 1350, courier: 260, packing: 100 },
    { size: '24x36', w: 24, h: 36, retail: 3500, wholesale: 1900, courier: 390, packing: 130 },
    { size: '30x40', w: 30, h: 40, retail: 4000, wholesale: 2800, courier: 550, packing: 150 },
    { size: '24x48', w: 24, h: 48, retail: 5500, wholesale: 3500, courier: 700, packing: 180 },
    { size: '36x48', w: 36, h: 48, retail: 6500, wholesale: 4000, courier: 800, packing: 250 },
    { size: '40x60', w: 40, h: 60, retail: 9000, wholesale: 6800, courier: 900, packing: 280 }
];

// --- 2. Artisan Gift Items Detailed Database ---
const PRODUCT_DATA = {
    // Frames (Detailed Modals)
    'frame-2x2': {
        title: '2x2 Inch Frame',
        price: '₹80/-',
        desc: 'Our smallest premium framing layout. Ideal for tiny portrait keepsakes, desk lockets, and minimalist wall collage sets.',
        specs: ['Size: 2x2 Inches', 'Price: ₹80/-'],
        image: 'assets/hero_bg.png',
        isFrame: true,
        aspectRatio: '1/1'
    },
    'frame-4x4': {
        title: '4x4 Inch Frame',
        price: '₹100/-',
        desc: 'A gorgeous square photo frame format. Ideal for Instagram layouts, classic portraits, and artistic prints.',
        specs: ['Size: 4x4 Inches', 'Price: ₹100/-'],
        image: 'assets/gift_heart_keychain.png',
        isFrame: true,
        aspectRatio: '1/1'
    },
    'frame-6x4': {
        title: '6x4 Inch Frame',
        price: '₹150/-',
        desc: 'The industry-standard landscape photo frame layout. Perfect for vacation snapshots, wedding couples, and family photos.',
        specs: ['Size: 6x4 Inches', 'Price: ₹150/-'],
        image: 'assets/hero_bg.png',
        isFrame: true,
        aspectRatio: '6/4'
    },
    'frame-10x8': {
        title: '10x8 Inch Frame',
        price: '₹320/-',
        desc: 'Our popular large frame size. High-impact borders that easily capture focal points. Excellent for graduation certificates and centerpiece portraits.',
        specs: ['Size: 10x8 Inches', 'Price: ₹320/-'],
        image: 'assets/gift_custom_pen.png',
        isFrame: true,
        aspectRatio: '10/8'
    },
    'frame-6x12': {
        title: '6x12 Inch Frame',
        price: '₹300/-',
        desc: 'A striking panoramic frame layout. Perfect for panoramic landscape photography or custom memory collage cards.',
        specs: ['Size: 6x12 Inches', 'Price: ₹300/-'],
        image: 'assets/hero_bg.png',
        isFrame: true,
        aspectRatio: '6/12'
    },
    'frame-12x18': {
        title: '12x18 Inch Frame',
        price: '₹800/-',
        desc: 'Premium display poster layout size. Captures extensive details and serves as a gorgeous room focus piece.',
        specs: ['Size: 12x18 Inches', 'Price: ₹800/-'],
        image: 'assets/hero_bg.png',
        isFrame: true,
        aspectRatio: '12/18'
    },

    // Gifts
    'gift-adjustable-kada': {
        title: 'Adjustable Kada',
        price: '₹500/-',
        desc: 'Beautiful adjustable metal bracelet finished in premium Silver/Gold tones. Elegant curve profile designed for daily wear or special occasions.',
        specs: ['Material: Premium Metal Alloy', 'Finish: Lustrous Gold / Silver', 'Size: Adjustable (Fits all)', 'Perfect gift item for all genders'],
        image: 'assets/gift_adjustable_kada.png'
    },
    'gift-full-kada': {
        title: 'Full Kada',
        price: '₹500/-',
        desc: 'An elegant, solid full kada with high-end polished surfaces. Solid structural weight makes a premium wrist statement.',
        specs: ['Material: Heavy-duty metal base', 'Finish: Ultra-polished Silver / Gold', 'Design: Clean minimalist solid circle', 'Tarnish resistant coating'],
        image: 'assets/gift_full_kada.png'
    },
    'gift-calendar-keychain': {
        title: 'Calendar Metal Keychain',
        price: '₹600/-',
        desc: 'Functional and highly stylish, this keychain has a custom-engraved calendar month page. A heart-shaped marker is engraved over your chosen anniversary date.',
        specs: ['Material: Premium Stainless steel', 'Personalization: Selectable month and highlighted day', 'Sturdy heavy-duty key ring', 'Free shipping included'],
        image: 'assets/gift_calendar_keychain.png'
    },
    'gift-heart-keychain': {
        title: 'Heart Metal Keychain',
        price: '₹600/-',
        desc: 'An adorable heart-shaped metal container key holder that opens to reveal double inserts for custom photos. Add 2 favorite photos to make it unique.',
        specs: ['Capacity: Holds 2 custom photographs', 'Material: Highly polished metal alloy', 'Shape: Fine heart contour outline', 'Perfect for partners & anniversaries'],
        image: 'assets/gift_heart_keychain.png'
    },
    'gift-customized-pen': {
        title: 'Customized Engraved Pen',
        price: '₹400/-',
        desc: 'Elevate your office stationery with this luxurious customized pen. Includes name engraving in premium gold typography.',
        specs: ['Ink Color: Deep Black / Blue refillable', 'Engraving: Gold-accented precision calligraphy', 'Weight: Comfortable balanced barrel', 'Free shipping included'],
        image: 'assets/gift_custom_pen.png'
    },
    'gift-film-roll': {
        title: 'Film Roll (6 Images)',
        price: '₹1200/-',
        desc: 'A gorgeous vintage-style film canister containing a roll of your personalized images. Pull out the strip to reveal 6 of your favorite moments in high resolution.',
        specs: ['Capacity: 6 custom image panels', 'Design: Retro film canister simulation', 'Pull-out mechanism: Smooth slide ribbon', 'Unique, nostalgic gift concept'],
        image: 'assets/gift_heart_keychain.png', // Fallback
        isCustomFilmRoll: true
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // --- 3. Header Scroll Handler ---
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 4. Scroll Reveal & Nav Highlighting ---
    const revealElements = document.querySelectorAll('.catalog-card, .combo-card, .why-card, .about-section, .contact-section');
    revealElements.forEach(el => el.classList.add('scroll-reveal'));

    const sectionElements = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, { threshold: 0.15 });

    sectionElements.forEach(section => {
        if (section.getAttribute('id')) {
            sectionObserver.observe(section);
        }
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 5. Mobile Menu Navigation Toggle ---
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- 6. Interactive Frame Visualizer Logic (All 22 Sizes) ---
    const visualizerFrame = document.getElementById('visualizer-frame');
    const visualizerContentArea = document.getElementById('visualizer-content-area');
    const visualizerPlaceholder = document.getElementById('visualizer-placeholder-text');
    const visualizerBadge = document.getElementById('visualizer-badge');
    const visualizerUpload = document.getElementById('visualizer-upload');
    const btnUseSample = document.getElementById('btn-use-sample');
    const btnRotateFrame = document.getElementById('btn-rotate-frame');
    const btnToggleFit = document.getElementById('btn-toggle-fit');
    
    const sizeSelectDropdown = document.getElementById('visualizer-size-select');
    const quickChips = document.querySelectorAll('.chip-btn');

    const summarySize = document.getElementById('summary-size');
    const summaryPrice = document.getElementById('summary-price');
    const frameOrderCta = document.getElementById('frame-order-cta');

    let selectedSizeObj = FRAME_DATABASE[0]; // Default 2x2
    let isRotated = false; // Toggles Width / Height swapping
    let isContainFit = false; // Toggles cover vs contain

    // Exact Mathematical Visualizer Scaling
    const renderVisualizerFrame = () => {
        if (!selectedSizeObj) return;

        let w = selectedSizeObj.w;
        let h = selectedSizeObj.h;

        // Swap dimensions if orientation is rotated
        if (isRotated) {
            const temp = w;
            w = h;
            h = temp;
        }

        const maxW = 320;
        const maxH = 320;
        const ratio = w / h;

        let frameW, frameH;
        if (ratio >= 1) {
            // Landscape or Square
            frameW = maxW;
            frameH = maxW / ratio;
        } else {
            // Portrait
            frameH = maxH;
            frameW = maxH * ratio;
        }

        // Apply style dimensions with smooth transition
        visualizerFrame.style.width = `${Math.round(frameW)}px`;
        visualizerFrame.style.height = `${Math.round(frameH)}px`;
        visualizerFrame.style.aspectRatio = `${w}/${h}`;

        // Update Badge and Summary Card
        visualizerBadge.textContent = `${w}x${h}"`;
        summarySize.textContent = `${w} x ${h} Inch Frame`;
        summaryPrice.textContent = `₹${selectedSizeObj.retail}/-`;
        updateVisualizerOrderLink(w, h);
    };

    const updateVisualizerOrderLink = (w, h) => {
        const phone = '8220038065';
        const msg = `Hi Artify Aura!\n\nI want to order a custom frame:\n📦 *Frame Size:* ${w}x${h} Inches\n💰 *Price:* ₹${selectedSizeObj.retail}/-\n\nPlease guide me on completing my custom frame order.`;
        frameOrderCta.href = `https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`;
        frameOrderCta.target = '_blank';
    };

    // Synchronize selector select event
    const handleSizeSelection = (sizeName) => {
        const found = FRAME_DATABASE.find(f => f.size === sizeName);
        if (found) {
            selectedSizeObj = found;
            
            // Sync Dropdown Select
            sizeSelectDropdown.value = sizeName;

            // Sync Quick Chips styling
            quickChips.forEach(chip => {
                if (chip.getAttribute('data-size') === sizeName) {
                    chip.classList.add('active');
                } else {
                    chip.classList.remove('active');
                }
            });

            renderVisualizerFrame();
        }
    };

    sizeSelectDropdown.addEventListener('change', (e) => {
        handleSizeSelection(e.target.value);
    });

    quickChips.forEach(chip => {
        chip.addEventListener('click', () => {
            handleSizeSelection(chip.getAttribute('data-size'));
        });
    });

    // Orientation Rotater Button
    btnRotateFrame.addEventListener('click', () => {
        isRotated = !isRotated;
        renderVisualizerFrame();
    });

    // Toggle Photo Fitting Mode (Fill vs Fit)
    btnToggleFit.addEventListener('click', () => {
        isContainFit = !isContainFit;
        if (isContainFit) {
            visualizerContentArea.classList.add('contain-photo');
            btnToggleFit.textContent = 'Photo Fit: Fit';
        } else {
            visualizerContentArea.classList.remove('contain-photo');
            btnToggleFit.textContent = 'Photo Fit: Fill';
        }
    });

    // Handle Uploaded File & Automatically Check Orientation and Aspect Ratio Fit
    visualizerUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    const photoRatio = img.width / img.height;
                    
                    // Detect orientation (landscape vs portrait)
                    const isPhotoLandscape = photoRatio > 1;
                    const isFrameLandscape = selectedSizeObj.w > selectedSizeObj.h;
                    
                    // Rotate frame automatically to match photo orientation!
                    if (isPhotoLandscape !== isFrameLandscape) {
                        isRotated = true;
                    } else {
                        isRotated = false;
                    }

                    visualizerContentArea.style.backgroundImage = `url('${event.target.result}')`;
                    visualizerPlaceholder.style.display = 'none';

                    renderVisualizerFrame();
                };
                img.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Sample Images visualizer loader
    const sampleImages = [
        'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=600&auto=format&fit=crop', // Landscape Portrait
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop', // Landscape Art
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600&auto=format&fit=crop'  // Couple / Anniversary
    ];
    let sampleIndex = 0;

    btnUseSample.addEventListener('click', () => {
        const img = new Image();
        img.onload = () => {
            const photoRatio = img.width / img.height;
            const isPhotoLandscape = photoRatio > 1;
            const isFrameLandscape = selectedSizeObj.w > selectedSizeObj.h;
            
            if (isPhotoLandscape !== isFrameLandscape) {
                isRotated = true;
            } else {
                isRotated = false;
            }

            visualizerContentArea.style.backgroundImage = `url('${img.src}')`;
            visualizerPlaceholder.style.display = 'none';

            renderVisualizerFrame();
        };
        img.src = sampleImages[sampleIndex];
        sampleIndex = (sampleIndex + 1) % sampleImages.length;
    });

    // Initialize Default visualization
    renderVisualizerFrame();

    // --- 7. Pricing Table Dynamic Renderer ---
    const pricingTableTbody = document.getElementById('price-sheet-tbody');
    const pricingTableContainer = document.getElementById('pricing-table-container');
    const btnToggleSheet = document.getElementById('btn-toggle-sheet');

    // Build the table rows programmatically
    const buildPricingTable = () => {
        pricingTableTbody.innerHTML = FRAME_DATABASE.map(f => {
            const orderMsg = `Hi Artify Aura!\n\nI want to order a custom frame:\n📦 *Size:* ${f.size} Inches\n💰 *Price:* ₹${f.retail}/-`;
            const waLink = `https://wa.me/918220038065?text=${encodeURIComponent(orderMsg)}`;

            return `
                <tr>
                    <td><strong>${f.size} Inch</strong></td>
                    <td><strong>₹${f.retail}/-</strong></td>
                    <td>
                        <div style="display: flex; gap: 6px;">
                            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-table-order">
                            Order
                        </a>
                            <a href="https://instagram.com/artify__aura" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" title="Enquire on Instagram" style="padding: 8px;">IG</a>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    };

    buildPricingTable();

    // Toggle collapse sheet
    btnToggleSheet.addEventListener('click', () => {
        pricingTableContainer.classList.toggle('expanded');
        if (pricingTableContainer.classList.contains('expanded')) {
            btnToggleSheet.textContent = 'Hide Price Sheet';
            
            // Scroll table into view
            setTimeout(() => {
                pricingTableContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 300);
        } else {
            btnToggleSheet.textContent = 'View Complete Price Sheet (All 22 Sizes)';
        }
    });

    // --- 8. Quick View Modal Management ---
    const modal = document.getElementById('quickview-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalContent = document.getElementById('modal-product-data');
    const quickviewButtons = document.querySelectorAll('.btn-quickview');

    const openModal = (productId) => {
        const product = PRODUCT_DATA[productId];
        if (!product) return;

        let imageHTML = '';

        if (product.isCustomFilmRoll) {
            imageHTML = `
                <div class="film-roll-mockup" style="transform: scale(0.9);">
                    <div class="film-canister">
                        <div class="canister-body">
                            <div class="canister-logo">Film 6</div>
                            <div class="canister-strip-out">
                                <span class="strip-hole"></span>
                                <span class="strip-hole"></span>
                                <span class="strip-hole"></span>
                            </div>
                        </div>
                    </div>
                    <div class="film-ribbon">
                        <div class="film-frame"><div class="film-img-placeholder i1"></div></div>
                        <div class="film-frame"><div class="film-img-placeholder i2"></div></div>
                        <div class="film-frame"><div class="film-img-placeholder i3"></div></div>
                    </div>
                </div>
            `;
        } else if (product.isFrame) {
            imageHTML = `
                <div class="frame-mock-graphic ratio-${product.aspectRatio.replace('/', '-')}" style="width:100%; height:100%;">
                    <div class="mock-gold-border">
                        <div class="mock-image-content" style="background-image: linear-gradient(to bottom, rgba(5,5,5,0.1), rgba(0,0,0,0.8)), url('${product.image}');"></div>
                    </div>
                </div>
            `;
        } else {
            imageHTML = `<img src="${product.image}" alt="${product.title}" class="modal-img">`;
        }

        const specsListHTML = product.specs.map(spec => `<li><span class="bullet-gold">✓</span> ${spec}</li>`).join('');

        const whatsappMsg = `Hi Artify Aura!\n\nI am interested in ordering:\n🎁 *Product:* ${product.title}\n💰 *Price:* ${product.price}\n\nPlease share order details!`;
        const waLink = `https://wa.me/918220038065?text=${encodeURIComponent(whatsappMsg)}`;

        modalContent.innerHTML = `
            <div class="modal-product-layout">
                <div class="modal-img-container">
                    ${imageHTML}
                </div>
                <div class="modal-details">
                    <span class="card-category">${product.isFrame ? 'Custom Size Frame' : 'Handcrafted Gift'}</span>
                    <h2 class="modal-title">${product.title}</h2>
                    <div class="modal-price">${product.price}</div>
                    <p class="modal-desc">${product.desc}</p>
                    
                    <ul class="modal-specs-list">
                        ${specsListHTML}
                    </ul>

                    <div style="display: flex; gap: 12px; margin-top: 24px;">
                        <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                        <svg viewBox="0 0 24 24" class="btn-icon"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.25 8.477 3.517 2.266 2.268 3.512 5.281 3.51 8.487-.005 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.503-5.729-1.46L0 24zm6.59-4.846c1.62.962 3.238 1.488 4.903 1.49 5.526 0 10.022-4.494 10.026-10.024.002-2.678-1.04-5.197-2.937-7.097-1.9-1.899-4.424-2.943-7.098-2.945-5.53 0-10.03 4.5-10.034 10.029-.001 1.737.478 3.427 1.396 4.93L1.922 22.13l4.725-1.976z" fill="currentColor"/></svg>
                        Order on WhatsApp
                    </a>
                        <a href="https://instagram.com/artify__aura" target="_blank" rel="noopener noreferrer" class="btn btn-outline" title="Enquire on Instagram"><svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg> Enquire</a>
                    </div>
                </div>
            </div>
        `;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Bind Quick View triggers dynamically (delegated or static)
    document.addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('btn-quickview')) {
            const productId = e.target.getAttribute('data-product-id');
            openModal(productId);
        }
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // --- 9. Direct WhatsApp checkout triggers ---
    const orderSingleButtons = document.querySelectorAll('.btn-order-single');
    orderSingleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-product-name');
            const price = btn.getAttribute('data-product-price');
            
            const msg = `Hi Artify Aura!\n\nI want to order:\n🎁 *Product:* ${name}\n💰 *Price:* ${price}\n✨ *Perk:* Free shipping included.\n\nPlease share payment procedures.`;
            window.open(`https://wa.me/918220038065?text=${encodeURIComponent(msg)}`, '_blank');
        });
    });

    const orderComboButtons = document.querySelectorAll('.btn-order-combo');
    orderComboButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-combo-name');
            const price = btn.getAttribute('data-combo-price');

            const msg = `Hi Artify Aura!\n\nI want to order the Premium Combo:\n🎀 *Combo Name:* "${name}"\n💰 *Price:* ${price}\n🚚 *Shipping:* Free shipping included!\n\nLet me know how to proceed.`;
            window.open(`https://wa.me/918220038065?text=${encodeURIComponent(msg)}`, '_blank');
        });
    });

    // --- 10. Inquiry Form submit helper ---
    const inquiryForm = document.getElementById('inquiry-form');
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('form-name').value;
        const phone = document.getElementById('form-phone').value;
        const interest = document.getElementById('form-interest').value;
        const customDetails = document.getElementById('form-message').value;

        let interestText = interest === 'None' ? 'General Inquiry' : interest;
        let detailsText = customDetails.trim() === '' ? 'None provided' : customDetails;

        const msg = `Hi Artify Aura!\n\nNew Inquiry received from portfolio:\n👤 *Customer Name:* ${name}\n📞 *Phone Number:* ${phone}\n🛍️ *Interested In:* ${interestText}\n✍ *Customization Details:* ${detailsText}\n\nPlease review and get back to me!`;

        window.open(`https://wa.me/918220038065?text=${encodeURIComponent(msg)}`, '_blank');
        inquiryForm.reset();
    });
});

// --- 11. Dynamic Aesthetics (Cursor & Particles) ---
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.custom-cursor-follower');

if (window.matchMedia("(pointer: fine)").matches) {
    let mouseX = 0, mouseY = 0;
    let posX = 0, posY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateCursor() {
        posX += (mouseX - posX) * 0.15;
        posY += (mouseY - posY) * 0.15;
        if(follower) {
            follower.style.left = posX + 'px';
            follower.style.top = posY + 'px';
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverElements = document.querySelectorAll('a, button, .catalog-card, .chip-btn, .nav-link');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
            follower.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
            follower.classList.remove('active');
        });
    });
}

// Canvas Particles for Hero Section
const canvas = document.getElementById('hero-particles');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];

    function initParticles() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = document.querySelector('.hero-section').offsetHeight;
        particles = [];
        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2.5 + 0.5,
                speedX: Math.random() * 0.6 - 0.3,
                speedY: Math.random() * -0.8 - 0.2,
                opacity: Math.random() * 0.6 + 0.1
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
            ctx.fill();

            p.x += p.speedX;
            p.y += p.speedY;

            if (p.y < 0) {
                p.y = height;
                p.x = Math.random() * width;
            }
            if (p.x > width) p.x = 0;
            if (p.x < 0) p.x = width;
        });
        requestAnimationFrame(drawParticles);
    }

    initParticles();
    drawParticles();
    window.addEventListener('resize', initParticles);
}
