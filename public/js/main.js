// Shared Header and Footer injection
document.addEventListener('DOMContentLoaded', () => {
    injectHeader();
    injectFooter();
    injectWhatsAppButton();
    setupMobileMenu();
});

function injectHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    header.innerHTML = `
        <div class="bg-black text-white text-xs py-2 px-4">
            <div class="max-w-7xl mx-auto flex justify-between items-center">
                <div class="flex items-center space-x-4">
                    <span>📍 Sodepur & Kalyani, West Bengal</span>
                    <span class="hidden md:inline">📞 +91 96743 95304</span>
                </div>
                <div class="flex items-center space-x-3">
                    <button onclick="setLang('en')" class="lang-btn px-2 py-0.5 rounded text-xs font-semibold ${currentLang === 'en' ? 'bg-[#C8102E] text-white' : 'bg-gray-800 text-gray-300'}" data-lang="en">EN</button>
                    <button onclick="setLang('bn')" class="lang-btn px-2 py-0.5 rounded text-xs font-semibold ${currentLang === 'bn' ? 'bg-[#C8102E] text-white' : 'bg-gray-800 text-gray-300'}" data-lang="bn">বাংলা</button>
                </div>
            </div>
        </div>
        <nav class="bg-white shadow-md sticky top-0 z-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-20">
                    <div class="flex items-center space-x-3">
                        <a href="index.html" class="flex items-center space-x-3">
                            <img src="/uploads/logo.jpg" alt="Karbala Logo" class="w-12 h-12 object-contain">
                            <div>
                                <span class="block font-bold text-gray-900 tracking-wide text-lg sm:text-xl" data-i18n="brand_name">KARBALA FOOTBALL ACADEMY</span>
                                <span class="block text-xs text-gray-600 font-medium" data-i18n="brand_club">Organised by Karbala Sporting Club</span>
                            </div>
                        </a>
                    </div>
                    <div class="hidden xl:flex items-center space-x-5 text-sm font-semibold text-gray-800">
                        <a href="index.html" class="${currentPath === 'index.html' || currentPath === '' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_home">Home</a>
                        <a href="about.html" class="${currentPath === 'about.html' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_about">About Us</a>
                        <a href="philosophy.html" class="${currentPath === 'philosophy.html' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_philosophy">Philosophy</a>
                        <a href="programmes.html" class="${currentPath === 'programmes.html' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_programmes">Programmes</a>
                        <a href="admission.html" class="${currentPath === 'admission.html' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_admission">Admission</a>
                        <a href="coach.html" class="${currentPath === 'coach.html' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_coach">Coach</a>
                        <a href="centres.html" class="${currentPath === 'centres.html' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_centres">Centres</a>
                        <a href="fixtures.html" class="${currentPath === 'fixtures.html' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_fixtures">Fixtures</a>
                        <a href="gallery.html" class="${currentPath === 'gallery.html' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_gallery">Gallery</a>
                        <a href="contact.html" class="${currentPath === 'contact.html' ? 'text-[#C8102E] border-b-2 border-[#C8102E]' : 'hover:text-[#C8102E]'}" data-i18n="nav_contact">Contact</a>
                        <a href="admin.html" class="text-xs px-2.5 py-1 bg-gray-900 text-white rounded hover:bg-[#C8102E]" data-i18n="nav_admin">Admin</a>
                    </div>
                    <div class="flex items-center xl:hidden">
                        <button id="mobile-menu-btn" class="p-2 rounded-md text-gray-700 hover:text-[#C8102E] focus:outline-none">
                            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden xl:hidden bg-white border-t px-4 pt-2 pb-6 space-y-2">
                <a href="index.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_home">Home</a>
                <a href="about.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_about">About Us</a>
                <a href="philosophy.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_philosophy">Philosophy</a>
                <a href="programmes.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_programmes">Programmes</a>
                <a href="admission.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_admission">Admission</a>
                <a href="coach.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_coach">Coach</a>
                <a href="centres.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_centres">Centres</a>
                <a href="fixtures.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_fixtures">Fixtures</a>
                <a href="gallery.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_gallery">Gallery</a>
                <a href="contact.html" class="block py-2 font-medium text-gray-800 hover:text-[#C8102E]" data-i18n="nav_contact">Contact</a>
                <a href="admin.html" class="block py-2 font-medium text-gray-900 bg-gray-100 rounded px-2" data-i18n="nav_admin">Admin Dashboard</a>
            </div>
        </nav>
    `;
}

function injectFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    footer.innerHTML = `
        <footer class="bg-[#171717] text-white pt-16 pb-12 border-t-4 border-[#C8102E]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
                <div>
                    <div class="flex items-center space-x-3 mb-4">
                        <img src="/uploads/logo.svg" alt="Karbala Logo" class="w-10 h-10 object-contain">
                        <span class="font-bold text-lg tracking-wider" data-i18n="brand_name">KARBALA FOOTBALL ACADEMY</span>
                    </div>
                    <p class="text-gray-400 text-sm mb-4" data-i18n="footer_note">Karbala Football Academy is organised by Karbala Sporting Club, West Bengal.</p>
                                    </div>
                <div>
                    <h3 class="text-lg font-bold mb-4 border-b border-gray-800 pb-2" data-i18n="footer_quick">Quick Links</h3>
                    <ul class="space-y-2 text-sm text-gray-300">
                        <li><a href="about.html" class="hover:text-[#C8102E]" data-i18n="nav_about">About Us</a></li>
                        <li><a href="programmes.html" class="hover:text-[#C8102E]" data-i18n="nav_programmes">Programmes & Fees</a></li>
                        <li><a href="admission.html" class="hover:text-[#C8102E]" data-i18n="nav_admission">Admission & Trials</a></li>
                        <li><a href="fixtures.html" class="hover:text-[#C8102E]" data-i18n="nav_fixtures">Fixtures & News</a></li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-lg font-bold mb-4 border-b border-gray-800 pb-2" data-i18n="footer_contact">Get in Touch</h3>
                    <p class="text-sm text-gray-300 mb-2">📍 Sodepur & Kalyani, West Bengal</p>
                    <p class="text-sm text-gray-300 mb-2">📞 +91 96743 95304</p>
                    <p class="text-sm text-gray-300 mb-2">✉️ ps.soccercoach@gmail.com</p>
                </div>
                <div>
                    <h3 class="text-lg font-bold mb-4 border-b border-gray-800 pb-2">Connect With Us</h3>
                    <div class="flex space-x-4 mb-4">
                        <a href="#" class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#C8102E] transition">f</a>
                        <a href="#" class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#C8102E] transition">ig</a>
                        <a href="#" class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#C8102E] transition">yt</a>
                        <a href="https://wa.me/919674395304" target="_blank" class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition">wa</a>
                    </div>
                    <p class="text-xs text-gray-400">Official WhatsApp: +91 96743 95304</p>
                </div>
            </div>
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
                &copy; 2026 Karbala Football Academy (Karbala Sporting Club). <span data-i18n="footer_rights">All rights reserved.</span>
            </div>
        </footer>
    `;
}

function injectWhatsAppButton() {
    const div = document.createElement('div');
    div.innerHTML = `
        <a href="https://wa.me/919674395304?text=Hello%20Karbala%20Football%20Academy,%20I%20would%20like%20to%20know%20more%20about%20admissions." target="_blank" class="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition transform hover:scale-110 flex items-center space-x-2">
            <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
            <span class="hidden md:inline font-bold text-sm" data-i18n="btn_whatsapp">WhatsApp Us</span>
        </a>
    `;
    document.body.appendChild(div);
}

function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }
}
