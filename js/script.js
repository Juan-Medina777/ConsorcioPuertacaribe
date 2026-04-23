(function () {
    'use strict';

    const SUPABASE_URL = 'https://sgfkigdqaeascdccxsvn.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNnZmtpZ2RxYWVhc2NkY2N4c3ZuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3OTEzMjcsImV4cCI6MjA5MjM2NzMyN30.H5YnQ_bbqv0-MA9qxfeEFV9y3jWN3BsLBX2KoZLCbNk';

    const STORAGE_KEYS = {
        seeded: 'pc_seeded_v1',
        supabaseMode: 'pc_supabase_mode_v1',
        localBackup: 'pc_local_backup_v1',
        localBackupDownloaded: 'pc_local_backup_downloaded_v1',
        testingCleanupDone: 'pc_testing_cleanup_v1',
        attractions: 'pc_attractions',
        hotels: 'pc_hotels',
        agencies: 'pc_agencies',
        events: 'pc_events',
        supportChannels: 'pc_support_channels',
        contactRequests: 'pc_contact_requests',
        recoveryTokens: 'pc_recovery_tokens',
        recoveryAttempts: 'pc_recovery_attempts',
        recoveryOutbox: 'pc_recovery_outbox',
        users: 'pc_users',
        itineraries: 'pc_itineraries_v1',
        itineraryDraft: 'pc_itinerary_draft_v1',
        session: 'pc_session',
    };

    const SeedData = {
        attractions: [
            { id: 1, nombre: 'Gran Malecon del Rio', categoria: 'Naturaleza', ubicacion: 'Barranquilla', descripcion: 'Recorrido junto al rio Magdalena, miradores y zona gastronomica.', contacto: '+57 300 111 1001', imagen: 'assets/imgs/turismo_sostnibleimg1.png', gancho: 'Vista al rio y sunsets imperdibles' },
            { id: 2, nombre: 'Museo del Caribe', categoria: 'Cultura', ubicacion: 'Centro Historico', descripcion: 'Exhibiciones sobre identidad, musica y patrimonio del Caribe colombiano.', contacto: '+57 300 111 1002', imagen: 'assets/banner/agenda_cultural.png', gancho: 'Plan cultural ideal para todo el dia' },
            { id: 3, nombre: 'Barrio Abajo y Carnaval', categoria: 'Cultura', ubicacion: 'Barrio Abajo', descripcion: 'Ruta guiada por historia del Carnaval y casas tradicionales.', contacto: '+57 300 111 1003', imagen: 'assets/imgs/servicios_turisticos_img.jpg', gancho: 'Tradicion viva y color en cada calle' },
            { id: 4, nombre: 'Playas de Puerto Colombia', categoria: 'Naturaleza', ubicacion: 'Puerto Colombia', descripcion: 'Plan de playa, gastronomia y atardeceres en el muelle.', contacto: '+57 300 111 1004', imagen: 'assets/imgs/turismo_sostenibleimg2.jpg', gancho: 'Brisa, mar y gastronomia local' },
            { id: 5, nombre: 'Ruta de Sabores del Atlantico', categoria: 'Gastronomia', ubicacion: 'Barranquilla', descripcion: 'Degustacion de butifarra, arepa de huevo y cocina local.', contacto: '+57 300 111 1005', imagen: 'assets/imgs/turismo_sostenibleimg2.jpg', gancho: 'Sabores tipicos en formato de experiencia' },
            { id: 6, nombre: 'Castillo de Salgar', categoria: 'Historia', ubicacion: 'Puerto Colombia', descripcion: 'Recorrido historico con vista al mar Caribe.', contacto: '+57 300 111 1006', imagen: 'assets/banner/desc_barranquilla.png', gancho: 'Panoramica costera para fotos memorables' },
        ],
        hotels: [
            { id: 1, nombre: 'Hotel Caribe Norte', zona: 'norte', tipo: '5estrellas', telefono: '+57 300 201 0001', email: 'reservas@caribenorte.demo', direccion: 'Cra 52 #80-20', imagen: 'assets/imgs/servicios_turisticos_img.jpg', precioDesde: '$420.000', destaque: 'Roof pool y skyline', puntuacion: '4.8' },
            { id: 2, nombre: 'Suites Malecon', zona: 'centro', tipo: '4estrellas', telefono: '+57 300 201 0002', email: 'info@suitesmalecon.demo', direccion: 'Via 40 #75-10', imagen: 'assets/banner/desc_barranquilla.png', precioDesde: '$310.000', destaque: 'Vista al malecon', puntuacion: '4.6' },
            { id: 3, nombre: 'Posada Rio Vivo', zona: 'centro', tipo: '3estrellas', telefono: '+57 300 201 0003', email: 'contacto@riovivo.demo', direccion: 'Calle 30 #45-08', imagen: 'assets/banner/agenda_cultural.png', precioDesde: '$220.000', destaque: 'Cercania a sitios culturales', puntuacion: '4.4' },
            { id: 4, nombre: 'Hostal La Arenosa', zona: 'sur', tipo: 'hostal', telefono: '+57 300 201 0004', email: 'hola@hostalarenosa.demo', direccion: 'Cra 8 #38-44', imagen: 'assets/imgs/turismo_sostnibleimg1.png', precioDesde: '$95.000', destaque: 'Plan economico y social', puntuacion: '4.2' },
            { id: 5, nombre: 'Eco Playa Lodge', zona: 'playa', tipo: '4estrellas', telefono: '+57 300 201 0005', email: 'ventas@ecoplaya.demo', direccion: 'Km 12 Via al Mar', imagen: 'assets/imgs/turismo_sostenibleimg2.jpg', precioDesde: '$360.000', destaque: 'A pasos del mar', puntuacion: '4.7' },
        ],
        agencies: [
            { id: 1, nombre: 'Viajes Puerta Dorada', telefono: '+57 300 301 0001', email: 'comercial@puertadorada.demo', horario: 'Lun-Vie 8:00-18:00 / Sab 8:00-13:00', especialidad: 'Circuitos urbanos' },
            { id: 2, nombre: 'Atlante Travel', telefono: '+57 300 301 0002', email: 'ventas@atlantetravel.demo', horario: 'Lun-Sab 9:00-18:00', especialidad: 'Paquetes premium' },
            { id: 3, nombre: 'Rutas Caribe SAS', telefono: '+57 300 301 0003', email: 'servicio@rutascaribe.demo', horario: 'Lun-Vie 8:30-17:30', especialidad: 'Tours gastronomicos' },
            { id: 4, nombre: 'Explora Barranquilla', telefono: '+57 300 301 0004', email: 'info@explorabq.demo', horario: 'Todos los dias 8:00-20:00', especialidad: 'Experiencias culturales' },
        ],
        events: [
            { id: 1, nombre: 'Noche de Tambora', categoria: 'Musica', fecha: '2026-03-28', lugar: 'Plaza de la Paz', ubicacion: 'Barranquilla', hora: '19:00', descripcion: 'Concierto de ritmos caribenos y agrupaciones locales.' },
            { id: 2, nombre: 'Feria Artesanal del Atlantico', categoria: 'Cultura', fecha: '2026-04-06', lugar: 'Centro de Eventos Puerta de Oro', ubicacion: 'Centro Historico', hora: '10:00', descripcion: 'Muestra de artesanos y diseno regional.' },
            { id: 3, nombre: 'Ruta Ecologica Manglar Vivo', categoria: 'Naturaleza', fecha: '2026-04-12', lugar: 'Cienaga de Mallorquin', ubicacion: 'Puerto Colombia', hora: '07:30', descripcion: 'Recorrido guiado por ecosistemas costeros.' },
            { id: 4, nombre: 'Festival de Cocina de Rio', categoria: 'Gastronomia', fecha: '2026-04-20', lugar: 'Malecon del Rio', ubicacion: 'Barranquilla', hora: '12:00', descripcion: 'Cocina en vivo y degustaciones de chefs locales.' },
            { id: 5, nombre: 'Encuentro de Danzas del Caribe', categoria: 'Cultura', fecha: '2026-05-03', lugar: 'Teatro Amira de la Rosa', hora: '18:30', descripcion: 'Presentaciones folcloricas de diferentes regiones.' },
            { id: 6, nombre: 'Sesion de Jazz al Rio', categoria: 'Musica', fecha: '2026-05-10', lugar: 'Gran Malecon', ubicacion: 'Barranquilla', hora: '20:00', descripcion: 'Concierto al aire libre con artistas invitados.' },
        ],
        supportChannels: [
            { id: 1, canal: 'Linea de atencion general', telefono: '+57 (5) 345 2200', correo: 'atencion@puertacaribe.com', horario: 'Lun-Vie 8:00-18:00' },
            { id: 2, canal: 'Soporte de reservas', telefono: '+57 300 555 1100', correo: 'reservas@puertacaribe.com', horario: 'Todos los dias 7:00-22:00' },
            { id: 3, canal: 'Asesoria a prestadores', telefono: '+57 300 555 1101', correo: 'prestadores@puertacaribe.com', horario: 'Lun-Vie 8:30-17:30' },
        ],
        contactRequests: [],
        recoveryTokens: [],
        recoveryAttempts: [],
        recoveryOutbox: [],
        users: [
            // Usuario Regular
            {
                id: 1001,
                username: 'visitante',
                email: 'visitante@puertacaribe.com',
                password: 'Visitante2026',
                nombre: 'Juan',
                apellido: 'Pérez',
                role: 'Usuario',
                createdAt: new Date().toISOString(),
            },
            // Empleado
            {
                id: 1002,
                username: 'empleado',
                email: 'empleado@puertacaribe.com',
                password: 'Empleado2026',
                nombre: 'María',
                apellido: 'García',
                role: 'Empleado',
                createdAt: new Date().toISOString(),
            },
            // Admin
            {
                id: 1003,
                username: 'admin',
                email: 'admin@puertacaribe.com',
                password: 'Admin2026',
                nombre: 'Carlos',
                apellido: 'Martínez',
                role: 'Admin',
                createdAt: new Date().toISOString(),
            },
            // Dueño
            {
                id: 1004,
                username: 'dueno',
                email: 'dueno@puertacaribe.com',
                password: 'Dueno2026',
                nombre: 'Roberto',
                apellido: 'López',
                role: 'Dueño',
                createdAt: new Date().toISOString(),
            },
        ],
    };

    const SupabaseCache = {
        attractions: null,
        events: null,
        hotels: null,
        agencies: null,
        supportChannels: null,
    };

    function readStore(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (err) {
            return fallback;
        }
    }

    function initializeItineraryPage() {
        const weekGrid = document.getElementById('itineraryWeekGrid');
        if (!weekGrid) return;

        const workspace = document.getElementById('itineraryWorkspace');
        const weekView = document.querySelector('.itinerary-week-view');
        const mapView = document.querySelector('.itinerary-map-view');
        const viewMonthBtn = document.getElementById('itineraryViewMonthBtn');
        const viewWeekBtn = document.getElementById('itineraryViewWeekBtn');
        const viewDayBtn = document.getElementById('itineraryViewDayBtn');
        const viewMapBtn = document.getElementById('itineraryViewMapBtn');

        const prevBtn = document.getElementById('itineraryPrevBtn');
        const todayBtn = document.getElementById('itineraryTodayBtn');
        const nextBtn = document.getElementById('itineraryNextBtn');

        const nameInput = document.getElementById('itineraryPageName');
        const hint = document.getElementById('itineraryPageHint');
        const count = document.getElementById('itineraryPageCount');
        const empty = document.getElementById('itineraryPageEmpty');
        const form = document.getElementById('itineraryPageForm');
        const clearBtn = document.getElementById('itineraryPageClearBtn');
        const shareBtn = document.getElementById('itineraryPageShareBtn');
        const mapBtn = document.getElementById('itineraryPageMapBtn');
        const mapContainer = document.getElementById('itineraryLeafletMap');
        const mapHint = document.getElementById('itineraryMapHint');

        const monthGrid = document.getElementById('itineraryMonthGrid');
        const monthLabel = document.getElementById('itineraryPageMonthLabel');
        const monthUndated = document.getElementById('itineraryMonthUndated');
        const dayTimeline = document.getElementById('itineraryDayTimeline');
        const dayLabel = document.getElementById('itineraryPageDayLabel');

        const rightTitle = document.getElementById('itineraryRightTitle');
        const rightBadge = document.getElementById('itineraryRightBadge');

        const weekContainer = document.getElementById('itineraryWeekContainer');
        const monthContainer = document.getElementById('itineraryMonthContainer');
        const dayContainer = document.getElementById('itineraryDayContainer');

        const imported = ItineraryService.importFromHash(window.location.hash || '');
        const session = AuthService.getSession();

        if (!imported && (!session || !session.accessToken)) {
            window.location.href = 'perfil.html';
            return;
        }

        const setHint = (text) => {
            if (hint) hint.textContent = String(text || '');
        };

        const GEO_CACHE_KEY = 'pc_geocode_cache_v1';
        const readGeoCache = () => readStore(GEO_CACHE_KEY, {});
        const writeGeoCache = (cache) => {
            try {
                localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(cache || {}));
            } catch (e) {
            }
        };

        const extractLocationQuery = (item) => {
            const meta = String(item && item.meta ? item.meta : '').trim();
            if (!meta) return '';
            const parts = meta.split(' - ').map((x) => x.trim()).filter(Boolean);
            const maybe = parts.length ? parts[parts.length - 1] : meta;
            return (maybe + ', Barranquilla, Colombia').trim();
        };

        const geocode = async (query) => {
            const q = String(query || '').trim();
            if (!q) return null;

            const cache = readGeoCache();
            if (cache[q]) return cache[q];

            const url = 'https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(q);
            const res = await fetch(url, {
                headers: {
                    'Accept': 'application/json',
                },
            });
            if (!res.ok) return null;
            const rows = await res.json();
            const first = Array.isArray(rows) && rows.length ? rows[0] : null;
            if (!first || !first.lat || !first.lon) return null;
            const point = { lat: Number(first.lat), lon: Number(first.lon) };
            if (!Number.isFinite(point.lat) || !Number.isFinite(point.lon)) return null;
            cache[q] = point;
            writeGeoCache(cache);
            return point;
        };

        let leafletMap = null;
        let leafletLayer = null;
        let leafletRoute = null;
        let leafletMarkers = [];

        let pickerModal = null;
        let pickerMap = null;
        let pickerMarker = null;
        let pickerTargetIndex = null;

        const monthNames = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];
        const pad2 = (n) => String(n).padStart(2, '0');
        const isoDate = (dateObj) => {
            const y = dateObj.getFullYear();
            const m = pad2(dateObj.getMonth() + 1);
            const d = pad2(dateObj.getDate());
            return y + '-' + m + '-' + d;
        };
        const parseTimeToMinutes = (raw) => {
            const t = String(raw || '').trim();
            const m = t.match(/^(\d{1,2})\s*:\s*(\d{2})/);
            if (!m) return 9 * 60;
            const hh = Number(m[1]);
            const mm = Number(m[2]);
            if (!Number.isFinite(hh) || !Number.isFinite(mm)) return 9 * 60;
            return Math.max(0, Math.min(23 * 60 + 59, hh * 60 + mm));
        };

        const state = {
            view: 'week',
            viewDate: new Date(),
            selectedDate: '',
            weekStart: null,
        };

        const startOfWeekMonday = (dateObj) => {
            const d = new Date(dateObj);
            if (Number.isNaN(d.getTime())) return new Date();
            const day = d.getDay();
            const diff = (day + 6) % 7;
            d.setHours(0, 0, 0, 0);
            d.setDate(d.getDate() - diff);
            return d;
        };

        const isSameDay = (a, b) => {
            if (!a || !b) return false;
            return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
        };

        const eventWeekday = (itItem) => {
            const details = resolveEventDetails(itItem);
            if (!details || !details.fecha) return null;
            const dt = new Date(String(details.fecha) + 'T00:00:00');
            if (Number.isNaN(dt.getTime())) return null;
            return (dt.getDay() + 6) % 7;
        };

        const STATIC_ITINERARY = true;

        const addDays = (dateObj, days) => {
            const d = new Date(dateObj);
            d.setDate(d.getDate() + days);
            return d;
        };

        const resolveEventDetails = (itItem) => {
            if (!itItem || itItem.type !== 'evento') return null;
            const events = LocalDB.getEvents();
            const ref = String(itItem.refId || '').trim();
            let found = null;
            if (ref) {
                found =
                    events.find((e) => String(e && e.id) === ref) ||
                    events.find((e) => String(e && e.nombre || '').trim() === ref) ||
                    null;
            }

            if (found && (getEventStartDate(found) || found.fecha)) {
                // Normalizar para que los renderers del itinerario puedan usar inicio/fin
                return Object.assign({}, found, {
                    fecha: getEventStartDate(found),
                    hora: getEventStartTime(found),
                    fecha_inicio: getEventStartDate(found),
                    hora_inicio: getEventStartTime(found),
                    fecha_fin: getEventEndDate(found),
                    hora_fin: getEventEndTime(found),
                });
            }

            const metaDateMatch = String(itItem.meta || '').match(/\b(\d{4}-\d{2}-\d{2})\b/);
            const fallbackFecha = String(itItem.fecha_inicio || itItem.fecha || (metaDateMatch ? metaDateMatch[1] : '') || '').trim();
            const fallbackHora = String(itItem.hora_inicio || itItem.hora || '').trim();
            const fallbackEndFecha = String(itItem.fecha_fin || fallbackFecha || '').trim();
            const fallbackEndHora = String(itItem.hora_fin || fallbackHora || '').trim();

            if (!fallbackFecha) return null;
            return {
                id: ref,
                nombre: String(itItem.title || ''),
                fecha: fallbackFecha,
                hora: fallbackHora,
                fecha_inicio: fallbackFecha,
                hora_inicio: fallbackHora,
                fecha_fin: fallbackEndFecha,
                hora_fin: fallbackEndHora,
                ubicacion: String(itItem.ubicacion || ''),
                lugar: String(itItem.ubicacion || ''),
            };
        };

        const buildTimelineShell = (daysCount) => {
            const grid = document.createElement('div');
            grid.className = 'pc-cal-grid' + (daysCount === 1 ? ' pc-cal-day' : '');

            const header = document.createElement('div');
            header.className = 'pc-cal-header';
            header.innerHTML = '<div class="pc-cal-gutter-head"></div>';
            for (let i = 0; i < daysCount; i += 1) {
                const head = document.createElement('div');
                head.className = 'pc-cal-day-head';
                header.appendChild(head);
            }
            grid.appendChild(header);

            const gutter = document.createElement('div');
            gutter.className = 'pc-cal-gutter';
            const hours = document.createElement('div');
            hours.className = 'pc-cal-hours';
            for (let h = 6; h <= 21; h += 1) {
                const lab = document.createElement('div');
                lab.className = 'pc-cal-hour-label';
                lab.textContent = pad2(h) + ':00';
                hours.appendChild(lab);
            }
            gutter.appendChild(hours);
            grid.appendChild(gutter);

            for (let i = 0; i < daysCount; i += 1) {
                const col = document.createElement('div');
                col.className = 'pc-cal-col';
                const inner = document.createElement('div');
                inner.className = 'pc-cal-col-grid';
                for (let h = 0; h <= 16; h += 1) {
                    const line = document.createElement('div');
                    line.className = 'pc-cal-hour-line';
                    line.style.top = (h * 48) + 'px';
                    inner.appendChild(line);
                }
                col.appendChild(inner);
                grid.appendChild(col);
            }
            return grid;
        };

        const renderDayTimeline = () => {
            if (!dayTimeline) return;
            const base = state.selectedDate
                ? new Date(state.selectedDate + 'T00:00:00')
                : new Date(state.viewDate);
            if (Number.isNaN(base.getTime())) return;
            const iso = isoDate(base);
            if (dayLabel) {
                dayLabel.textContent = base.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
            }

            if (rightTitle) rightTitle.textContent = 'Día';
            if (rightBadge) rightBadge.textContent = base.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });

            state.selectedDate = iso;

            const draft = ItineraryService.loadDraft();
            const items = Array.isArray(draft.items) ? draft.items : [];
            const scheduledEvents = [];
            const allDay = [];
            items.forEach((it) => {
                const details = resolveEventDetails(it);
                if (details && details.fecha === iso) {
                    scheduledEvents.push({ it, details });
                } else {
                    allDay.push(it);
                }
            });

            dayTimeline.innerHTML = '';
            const shell = buildTimelineShell(1);
            const head = shell.querySelector('.pc-cal-day-head');
            if (head) {
                head.innerHTML = base.toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' })
                    + '<span>' + scheduledEvents.length + ' eventos</span>';
            }

            const col = shell.querySelector('.pc-cal-col-grid');
            if (col) {
                scheduledEvents.forEach(({ it, details }) => {
                    const startMin = parseTimeToMinutes(details.hora_inicio || details.hora);
                    const endCandidate = parseTimeToMinutes(details.hora_fin || details.hora);
                    const endMin = Math.min(22 * 60, Math.max(startMin + 30, endCandidate));
                    const baseMin = 6 * 60;
                    const topMin = Math.max(0, startMin - baseMin);
                    const durMin = Math.max(20, endMin - Math.max(startMin, baseMin));
                    const topPx = (topMin / 60) * 48;
                    const heightPx = (durMin / 60) * 48;

                    const block = document.createElement('div');
                    block.className = 'pc-cal-event';
                    block.style.top = topPx + 'px';
                    block.style.height = heightPx + 'px';

                    const hourText = String(details && (details.hora_inicio || details.hora) ? (details.hora_inicio || details.hora) : (it && (it.hora_inicio || it.hora) ? (it.hora_inicio || it.hora) : '')).trim();
                    const locText = String(
                        (details && (details.ubicacion || details.lugar))
                            ? (details.ubicacion || details.lugar)
                            : (it && it.ubicacion ? it.ubicacion : '')
                    ).trim();
                    const metaText = (hourText && locText)
                        ? (hourText + ' · ' + locText)
                        : (hourText || locText);

                    block.innerHTML =
                        '<div class="pc-cal-event-title">' + (it.title || details.nombre || 'Evento') + '</div>' +
                        '<div class="pc-cal-event-meta">' + metaText + '</div>';
                    col.appendChild(block);
                });
            }

            if (allDay.length) {
                const allDayBox = document.createElement('div');
                allDayBox.style.padding = '12px';
                allDayBox.style.borderTop = '1px solid rgba(255,255,255,0.08)';
                allDayBox.innerHTML = '<div style="font-family:Montserrat,sans-serif;font-weight:900;font-size:12px;color:rgba(255,255,255,0.9);letter-spacing:0.4px;margin-bottom:8px;">Sin hora</div>';
                allDay.slice(0, 12).forEach((it) => {
                    const row = document.createElement('div');
                    row.style.padding = '8px 10px';
                    row.style.border = '1px solid rgba(255,255,255,0.08)';
                    row.style.borderRadius = '12px';
                    row.style.marginBottom = '8px';
                    row.innerHTML = '<div style="font-weight:800;color:#fff;font-size:12px;">' + (it.title || 'Elemento') + '</div>'
                        + '<div style="color:rgba(255,255,255,0.65);font-size:12px;">' + (it.meta || '') + '</div>';
                    allDayBox.appendChild(row);
                });
                dayTimeline.appendChild(shell);
                dayTimeline.appendChild(allDayBox);
                return;
            }

            dayTimeline.appendChild(shell);
        };

        const renderMonthGrid = () => {
            if (!monthGrid) return;
            const year = state.viewDate.getFullYear();
            const month = state.viewDate.getMonth();
            if (monthLabel) monthLabel.textContent = monthNames[month] + ' ' + year;

            if (rightTitle) rightTitle.textContent = 'Mes';
            if (rightBadge) rightBadge.textContent = monthNames[month].slice(0, 3);

            const firstDay = new Date(year, month, 1).getDay();
            const startDay = firstDay === 0 ? 6 : firstDay - 1;
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const daysInPrevMonth = new Date(year, month, 0).getDate();

            const draft = ItineraryService.loadDraft();
            const items = Array.isArray(draft.items) ? draft.items : [];
            const byDate = new Map();
            items.forEach((it) => {
                const details = resolveEventDetails(it);
                if (!details || !details.fecha) return;
                const start = String(details.fecha_inicio || details.fecha || '').trim();
                const end = String(details.fecha_fin || start || '').trim();
                if (!start) return;

                // Expandir rango (inclusive) para marcar cada día en Mes
                const cursor = new Date(start + 'T00:00:00');
                const endDt = new Date(end + 'T00:00:00');
                if (Number.isNaN(cursor.getTime()) || Number.isNaN(endDt.getTime())) return;
                while (cursor <= endDt) {
                    const iso = isoDate(cursor);
                    if (!byDate.has(iso)) byDate.set(iso, []);
                    byDate.get(iso).push({ it, details });
                    cursor.setDate(cursor.getDate() + 1);
                }
            });

            monthGrid.innerHTML = '';

            for (let i = startDay - 1; i >= 0; i -= 1) {
                const cell = document.createElement('div');
                cell.className = 'calendar-day empty';
                cell.textContent = String(daysInPrevMonth - i);
                monthGrid.appendChild(cell);
            }

            for (let day = 1; day <= daysInMonth; day += 1) {
                const dateObj = new Date(year, month, day);
                const iso = isoDate(dateObj);
                const cell = document.createElement('div');
                const list = byDate.get(iso) || [];
                const has = list.length > 0;
                cell.className = 'calendar-day' + (has ? ' has-event' : '');

                const today = new Date();
                const todayIso = isoDate(new Date(today.getFullYear(), today.getMonth(), today.getDate()));
                if (iso === todayIso) cell.classList.add('today');

                const dayNumber = document.createElement('span');
                dayNumber.className = 'day-number';
                dayNumber.textContent = String(day);
                cell.appendChild(dayNumber);

                // Jerarquía: Mes -> Semana (click en celda), Mes -> Día (click en número/pill)
                cell.addEventListener('click', function () {
                    state.weekStart = startOfWeekMonday(dateObj);
                    state.viewDate = new Date(state.weekStart);
                    state.selectedDate = iso;
                    setView('week');
                    syncNavButtons();
                });

                dayNumber.addEventListener('click', function (e) {
                    e.stopPropagation();
                    state.selectedDate = iso;
                    state.viewDate = new Date(iso + 'T00:00:00');
                    setView('day');
                    syncNavButtons();
                });

                if (has) {
                    const wrap = document.createElement('div');
                    wrap.className = 'pc-month-events';

                    const sorted = list.slice().sort((a, b) => {
                        const am = parseTimeToMinutes(a.details && (a.details.hora_inicio || a.details.hora));
                        const bm = parseTimeToMinutes(b.details && (b.details.hora_inicio || b.details.hora));
                        return am - bm;
                    });

                    const max = 2;
                    sorted.slice(0, max).forEach((row) => {
                        const pill = document.createElement('div');
                        pill.className = 'pc-month-pill';
                        const t = String(row.details && (row.details.hora_inicio || row.details.hora) ? (row.details.hora_inicio || row.details.hora) : '').trim();
                        pill.textContent = (t ? (t + ' ') : '') + String(row.details && (row.details.nombre || row.it.title) ? (row.details.nombre || row.it.title) : (row.it.title || 'Evento'));
                        pill.addEventListener('click', function (e) {
                            e.stopPropagation();
                            state.selectedDate = iso;
                            state.viewDate = new Date(iso + 'T00:00:00');
                            setView('day');
                            syncNavButtons();
                        });
                        wrap.appendChild(pill);
                    });

                    if (sorted.length > max) {
                        const more = document.createElement('div');
                        more.className = 'pc-month-more';
                        more.textContent = '+' + String(sorted.length - max);
                        wrap.appendChild(more);
                    }

                    cell.appendChild(wrap);
                }
                if (state.selectedDate === iso) cell.classList.add('selected-day');
                monthGrid.appendChild(cell);
            }

            const missing = 42 - monthGrid.children.length;
            for (let k = 1; k <= missing; k += 1) {
                const cell = document.createElement('div');
                cell.className = 'calendar-day empty';
                cell.textContent = String(k);
                monthGrid.appendChild(cell);
            }

            if (monthUndated) {
                monthUndated.innerHTML = '';
                monthUndated.hidden = true;
            }
        };

        const toLonLat = (loc) => {
            const lat = Number(loc && loc.lat);
            const lon = Number(loc && (loc.lon ?? loc.lng));
            if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
            return { lat, lon };
        };

        const ensurePickerModal = () => {
            if (pickerModal) return true;
            if (typeof window.L === 'undefined') return false;

            try {
                const styleId = 'pc-itinerary-picker-style';
                if (!document.getElementById(styleId)) {
                    const style = document.createElement('style');
                    style.id = styleId;
                    style.textContent =
                        '.itinerary-picker-modal{position:fixed;inset:0;z-index:13000;display:flex;align-items:center;justify-content:center;padding:18px;}' +
                        '.itinerary-picker-modal[hidden]{display:none;}' +
                        '.itinerary-picker-backdrop{position:absolute;inset:0;background:rgba(5,11,20,.62);backdrop-filter:blur(6px);}' +
                        '.itinerary-picker-panel{position:relative;width:min(760px,96vw);background:rgba(255,255,255,.96);border-radius:18px;border:1px solid rgba(255,255,255,.76);box-shadow:0 34px 90px rgba(0,0,0,.45);padding:16px;}' +
                        '.itinerary-picker-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;}' +
                        '.itinerary-picker-head h3{margin:0;font-family:Montserrat,sans-serif;font-weight:800;font-size:18px;color:#061022;}' +
                        '.itinerary-picker-close{border:0;border-radius:999px;width:34px;height:34px;cursor:pointer;font-size:18px;line-height:1;background:rgba(7,16,29,.06);color:rgba(7,16,29,.76);}' +
                        '.itinerary-picker-map{height:360px;border-radius:14px;overflow:hidden;border:1px solid rgba(7,16,29,.10);}' +
                        '.itinerary-picker-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap;}' +
                        '.itinerary-picker-meta{font-size:12px;color:rgba(7,16,29,.7);margin-top:10px;line-height:1.4;}';
                    document.head.appendChild(style);
                }

                pickerModal = document.createElement('div');
                pickerModal.className = 'itinerary-picker-modal';
                pickerModal.hidden = true;
                pickerModal.innerHTML =
                    '<div class="itinerary-picker-backdrop" data-it-pick-close="1"></div>' +
                    '<div class="itinerary-picker-panel" role="dialog" aria-modal="true">' +
                    '<div class="itinerary-picker-head">' +
                    '<h3>Seleccionar ubicación</h3>' +
                    '<button type="button" class="itinerary-picker-close" aria-label="Cerrar" data-it-pick-close="1">×</button>' +
                    '</div>' +
                    '<div class="itinerary-picker-map" id="itineraryPickerMap"></div>' +
                    '<div class="itinerary-picker-meta" id="itineraryPickerMeta">Mueve el marcador o haz click en el mapa para fijar una ubicación.</div>' +
                    '<div class="itinerary-picker-actions">' +
                    '<button type="button" class="itinerary-btn" data-it-pick-cancel="1">Cancelar</button>' +
                    '<button type="button" class="itinerary-btn primary" data-it-pick-save="1">Guardar ubicación</button>' +
                    '</div>' +
                    '</div>';
                document.body.appendChild(pickerModal);

                pickerModal.addEventListener('click', function(e) {
                    const close = e.target.closest('[data-it-pick-close="1"], [data-it-pick-cancel="1"]');
                    if (close) {
                        pickerModal.hidden = true;
                        pickerTargetIndex = null;
                        return;
                    }
                });

                const saveBtn = pickerModal.querySelector('[data-it-pick-save="1"]');
                if (saveBtn) {
                    saveBtn.addEventListener('click', function() {
                        if (pickerTargetIndex === null) return;
                        if (!pickerMap || !pickerMarker) return;
                        const pos = pickerMarker.getLatLng();
                        const draft = ItineraryService.loadDraft();
                        const items = Array.isArray(draft.items) ? draft.items.slice() : [];
                        if (!items[pickerTargetIndex]) return;
                        items[pickerTargetIndex] = Object.assign({}, items[pickerTargetIndex], {
                            location: { lat: pos.lat, lon: pos.lng, zoom: pickerMap.getZoom() },
                        });
                        draft.items = items;
                        ItineraryService.saveDraft(draft);
                        pickerModal.hidden = true;
                        pickerTargetIndex = null;
                        render();
                        showMessage('Ubicación guardada.', 'success');
                    });
                }

                return true;
            } catch (e) {
                return false;
            }
        };

        const openLocationPicker = (idx) => {
            if (!ensurePickerModal()) {
                showMessage('No se pudo cargar el mapa. Revisa tu conexión.', 'error');
                return;
            }
            pickerTargetIndex = Number(idx);
            if (!Number.isFinite(pickerTargetIndex)) {
                pickerTargetIndex = null;
                return;
            }
            pickerModal.hidden = false;

            const draft = ItineraryService.loadDraft();
            const items = Array.isArray(draft.items) ? draft.items : [];
            const current = items[pickerTargetIndex] || {};
            const saved = toLonLat(current.location);
            const center = saved ? [saved.lat, saved.lon] : [10.9878, -74.7889];
            const zoom = saved && current.location && Number.isFinite(Number(current.location.zoom)) ? Number(current.location.zoom) : 13;

            const mapEl = pickerModal.querySelector('#itineraryPickerMap');
            if (!mapEl) return;

            if (!pickerMap) {
                pickerMap = window.L.map(mapEl, { zoomControl: true });
                window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 19,
                    attribution: '&copy; OpenStreetMap',
                }).addTo(pickerMap);
                pickerMarker = window.L.marker(center, { draggable: true }).addTo(pickerMap);

                const updateMeta = () => {
                    const meta = pickerModal.querySelector('#itineraryPickerMeta');
                    if (!meta || !pickerMarker || !pickerMap) return;
                    const pos = pickerMarker.getLatLng();
                    meta.textContent = 'Lat: ' + pos.lat.toFixed(6) + ' · Lng: ' + pos.lng.toFixed(6) + ' · Zoom: ' + pickerMap.getZoom();
                };

                pickerMarker.on('dragend', updateMeta);
                pickerMap.on('click', function(e) {
                    if (!pickerMarker) return;
                    pickerMarker.setLatLng(e.latlng);
                    updateMeta();
                });
                pickerMap.on('zoomend', updateMeta);
                updateMeta();
            }

            pickerMap.setView(center, zoom);
            pickerMarker.setLatLng(center);
            window.setTimeout(() => {
                try { pickerMap.invalidateSize(); } catch (e) {}
            }, 60);
        };

        const clearMapOverlays = () => {
            if (leafletRoute && leafletMap) {
                try { leafletMap.removeLayer(leafletRoute); } catch (e) {}
            }
            leafletRoute = null;
            leafletMarkers.forEach((m) => {
                try { leafletMap.removeLayer(m); } catch (e) {}
            });
            leafletMarkers = [];
        };

        const ensureLeaflet = () => {
            if (!mapContainer || typeof window.L === 'undefined') return false;
            if (leafletMap) return true;
            leafletMap = window.L.map(mapContainer, { zoomControl: true });
            leafletLayer = window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; OpenStreetMap',
            });
            leafletLayer.addTo(leafletMap);
            leafletMap.setView([10.9878, -74.7889], 12);
            return true;
        };

        const routeOsrm = async (points) => {
            if (!points || points.length < 2) return null;
            const coords = points.map((p) => p.lon + ',' + p.lat).join(';');
            const url = 'https://router.project-osrm.org/route/v1/walking/' + coords + '?overview=full&geometries=geojson';
            const res = await fetch(url);
            if (!res.ok) return null;
            const data = await res.json();
            const route = data && data.routes && data.routes[0];
            if (!route || !route.geometry) return null;
            return route.geometry;
        };

        const renderLeafletMap = async () => {
            if (!ensureLeaflet()) return;

            const draft = ItineraryService.loadDraft();
            const items = Array.isArray(draft.items) ? draft.items : [];
            clearMapOverlays();

            const points = [];
            for (let i = 0; i < items.length; i += 1) {
                const it = items[i];
                const saved = toLonLat(it && it.location);
                if (saved) {
                    points.push(Object.assign({}, saved, { title: String(it.title || ''), meta: String(it.meta || '') }));
                    continue;
                }
                const q = extractLocationQuery(it);
                if (!q) continue;
                try {
                    const p = await geocode(q);
                    if (p) points.push(Object.assign({}, p, { title: String(it.title || ''), meta: String(it.meta || '') }));
                } catch (e) {
                }
                if (points.length >= 10) break;
            }

            if (points.length < 2) {
                leafletMap.setView([10.9878, -74.7889], 12);
                if (mapHint) mapHint.textContent = 'Agrega paradas con ubicación para ver puntos y ruta. (Se usan ubicaciones en texto.)';
                return;
            }

            if (mapHint) mapHint.textContent = 'Mapa interactivo listo. Arrastra tus paradas en Semana y vuelve a Mapa para actualizar.';

            points.forEach((p, idx) => {
                const marker = window.L.marker([p.lat, p.lon]).addTo(leafletMap);
                marker.bindPopup('<strong>' + (idx + 1) + '. ' + (p.title || 'Parada') + '</strong><br>' + (p.meta || ''));
                leafletMarkers.push(marker);
            });

            try {
                const geom = await routeOsrm(points);
                if (geom && geom.coordinates) {
                    const latlngs = geom.coordinates.map((c) => [c[1], c[0]]);
                    leafletRoute = window.L.polyline(latlngs, { color: '#00a8e8', weight: 5, opacity: 0.9 }).addTo(leafletMap);
                }
            } catch (e) {
            }

            const bounds = window.L.latLngBounds(points.map((p) => [p.lat, p.lon]));
            leafletMap.fitBounds(bounds.pad(0.25));
        };

        const dayNames = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

        const normalizeDay = (value) => {
            const n = Number(value);
            return Number.isFinite(n) && n >= 0 && n <= 6 ? n : 0;
        };

        const render = () => {
            const draft = ItineraryService.loadDraft();
            const rows = Array.isArray(draft.items) ? draft.items : [];
            if (nameInput && !nameInput.value) nameInput.value = String(draft.name || '');
            if (count) count.textContent = String(rows.length);
            if (rightBadge && state.view === 'week') rightBadge.textContent = String(rows.length);
            if (rightTitle && state.view === 'week') rightTitle.textContent = 'Semana';

            weekGrid.innerHTML = '';
            if (!rows.length) {
                if (empty) empty.hidden = false;
                updateMap();
                return;
            }
            if (empty) empty.hidden = true;

            const byDay = new Map();
            for (let d = 0; d < 7; d += 1) byDay.set(d, []);

            const weekStart = state.weekStart ? new Date(state.weekStart) : startOfWeekMonday(state.viewDate);
            const weekEnd = addDays(weekStart, 7);

            rows.forEach((x, idx) => {
                if (x && x.type === 'evento') {
                    const details = resolveEventDetails(x);
                    if (!details) return;
                    const startStr = String(details.fecha_inicio || details.fecha || '').trim();
                    const endStr = String(details.fecha_fin || startStr || '').trim();
                    if (!startStr) return;
                    const startDt = new Date(startStr + 'T00:00:00');
                    const endDt = new Date(endStr + 'T00:00:00');
                    if (Number.isNaN(startDt.getTime()) || Number.isNaN(endDt.getTime())) return;

                    // Si el rango no intersecta la semana, no se muestra
                    if (endDt < weekStart || startDt >= weekEnd) return;

                    // Si es multi-día, mostrarlo en cada día de esa semana que abarque
                    const cursor = new Date(startDt);
                    while (cursor <= endDt) {
                        if (cursor >= weekStart && cursor < weekEnd) {
                            const evDay = (cursor.getDay() + 6) % 7;
                            byDay.get(evDay).push({ row: x, idx });
                        }
                        cursor.setDate(cursor.getDate() + 1);
                    }
                    return;
                }

                const day = normalizeDay(x.day);
                byDay.get(day).push({ row: x, idx });
            });

            for (let d = 0; d < 7; d += 1) {
                const col = document.createElement('div');
                col.className = 'itinerary-day';
                col.dataset.day = String(d);

                const dayDate = addDays(weekStart, d);
                const isToday = isSameDay(dayDate, new Date());
                const dayBadge = dayDate.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
                col.innerHTML =
                    '<div class="itinerary-day-title">' +
                    '<strong>' + dayNames[d] + '</strong>' +
                    '<span>' + (isToday ? ('Hoy · ' + dayBadge) : dayBadge) + ' · ' + byDay.get(d).length + '</span>' +
                    '</div>' +
                    '<div class="itinerary-day-drop"></div>';
                weekGrid.appendChild(col);

                const drop = col.querySelector('.itinerary-day-drop');
                (byDay.get(d) || []).forEach(({ row: x, idx }) => {
                    const card = document.createElement('div');
                    card.className = 'itinerary-card';
                    card.setAttribute('draggable', 'false');
                    card.dataset.itIndex = String(idx);
                    card.innerHTML =
                        '<p class="itinerary-card-title">' + (x.title || 'Elemento') + '</p>' +
                        '<p class="itinerary-card-meta">' + (x.meta || '') + '</p>' +
                        '<div class="itinerary-card-actions">' +
                        '<button type="button" class="itinerary-btn small" data-it-loc="1" data-it-index="' + idx + '">' + (x && x.location ? 'Editar ubicación' : 'Ubicación') + '</button>' +
                        '<button type="button" class="itinerary-btn small danger" data-it-remove="1" data-it-type="' + x.type + '" data-it-id="' + x.refId + '">Quitar</button>' +
                        '</div>';
                    drop.appendChild(card);
                });
            }

            weekGrid.querySelectorAll('[data-it-remove="1"]').forEach((btn) => {
                btn.addEventListener('click', function () {
                    const type = this.getAttribute('data-it-type') || '';
                    const refId = this.getAttribute('data-it-id') || '';
                    ItineraryService.removeItem(type, refId);
                    render();
                });
            });

            weekGrid.querySelectorAll('[data-it-loc="1"]').forEach((btn) => {
                btn.addEventListener('click', function() {
                    const idx = Number(this.getAttribute('data-it-index') || '0');
                    openLocationPicker(idx);
                });
            });

            if (!STATIC_ITINERARY) {
                // noop
            }

            updateMap();

            if (state.view === 'month') renderMonthGrid();
            if (state.view === 'day') renderDayTimeline();
        };

        if (imported) {
            setHint('Itinerario cargado desde enlace. Puedes guardarlo en tu cuenta si inicias sesión.');
        }

        const setView = (view) => {
            const next = (view === 'map' || view === 'month' || view === 'day') ? view : 'week';
            state.view = next;
            if (workspace) workspace.dataset.view = next;
            if (weekView) weekView.hidden = next === 'map';
            if (mapView) mapView.hidden = next !== 'map';

            if (weekContainer) weekContainer.hidden = next !== 'week';
            if (monthContainer) monthContainer.hidden = next !== 'month';
            if (dayContainer) dayContainer.hidden = next !== 'day';

            if (viewMonthBtn) viewMonthBtn.classList.toggle('primary', next === 'month');
            if (viewWeekBtn) viewWeekBtn.classList.toggle('primary', next === 'week');
            if (viewDayBtn) viewDayBtn.classList.toggle('primary', next === 'day');
            if (viewMapBtn) viewMapBtn.classList.toggle('primary', next === 'map');

            if (next === 'month') renderMonthGrid();
            if (next === 'day') renderDayTimeline();
            if (next === 'map') {
                renderLeafletMap();
            }

            if (next === 'week') {
                const base = state.selectedDate ? new Date(state.selectedDate + 'T00:00:00') : new Date(state.viewDate);
                state.weekStart = startOfWeekMonday(base);
                state.viewDate = new Date(state.weekStart);
                if (rightTitle) rightTitle.textContent = 'Semana';
                if (rightBadge) {
                    const start = state.weekStart ? new Date(state.weekStart) : startOfWeekMonday(new Date());
                    const end = addDays(start, 6);
                    rightBadge.textContent = start.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' }) + ' - ' + end.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
                }
                render();
            }
        };

        const syncNavButtons = () => {
            const isTimeView = state.view === 'month' || state.view === 'day' || state.view === 'week';
            if (prevBtn) prevBtn.disabled = !isTimeView;
            if (todayBtn) todayBtn.disabled = !isTimeView;
            if (nextBtn) nextBtn.disabled = !isTimeView;
        };

        if (viewMonthBtn && viewMonthBtn.dataset.bound !== '1') {
            viewMonthBtn.dataset.bound = '1';
            viewMonthBtn.addEventListener('click', () => {
                if (state.view === 'week') {
                    const base = state.weekStart ? new Date(state.weekStart) : startOfWeekMonday(state.viewDate);
                    state.viewDate = new Date(base);
                    state.selectedDate = isoDate(base);
                }
                setView('month');
                syncNavButtons();
            });
        }

        if (viewWeekBtn && viewWeekBtn.dataset.bound !== '1') {
            viewWeekBtn.dataset.bound = '1';
            viewWeekBtn.addEventListener('click', () => {
                setView('week');
                syncNavButtons();
            });
        }
        if (viewDayBtn && viewDayBtn.dataset.bound !== '1') {
            viewDayBtn.dataset.bound = '1';
            viewDayBtn.addEventListener('click', () => {
                if (!state.selectedDate) state.selectedDate = isoDate(state.viewDate);
                setView('day');
                syncNavButtons();
            });
        }
        if (viewMapBtn && viewMapBtn.dataset.bound !== '1') {
            viewMapBtn.dataset.bound = '1';
            viewMapBtn.addEventListener('click', () => {
                setView('map');
                syncNavButtons();
            });
        }

        if (prevBtn && prevBtn.dataset.bound !== '1') {
            prevBtn.dataset.bound = '1';
            prevBtn.addEventListener('click', () => {
                if (state.view === 'month') {
                    state.viewDate = new Date(state.viewDate.getFullYear(), state.viewDate.getMonth() - 1, 1);
                    renderMonthGrid();
                } else if (state.view === 'week') {
                    const start = state.weekStart ? new Date(state.weekStart) : startOfWeekMonday(state.viewDate);
                    state.weekStart = addDays(start, -7);
                    state.viewDate = new Date(state.weekStart);
                    render();
                } else if (state.view === 'day') {
                    state.viewDate = addDays(state.viewDate, -1);
                    state.selectedDate = isoDate(state.viewDate);
                    renderDayTimeline();
                }
            });
        }
        if (nextBtn && nextBtn.dataset.bound !== '1') {
            nextBtn.dataset.bound = '1';
            nextBtn.addEventListener('click', () => {
                if (state.view === 'month') {
                    state.viewDate = new Date(state.viewDate.getFullYear(), state.viewDate.getMonth() + 1, 1);
                    renderMonthGrid();
                } else if (state.view === 'week') {
                    const start = state.weekStart ? new Date(state.weekStart) : startOfWeekMonday(state.viewDate);
                    state.weekStart = addDays(start, 7);
                    state.viewDate = new Date(state.weekStart);
                    render();
                } else if (state.view === 'day') {
                    state.viewDate = addDays(state.viewDate, 1);
                    state.selectedDate = isoDate(state.viewDate);
                    renderDayTimeline();
                }
            });
        }
        if (todayBtn && todayBtn.dataset.bound !== '1') {
            todayBtn.dataset.bound = '1';
            todayBtn.addEventListener('click', () => {
                state.viewDate = new Date();
                state.selectedDate = isoDate(state.viewDate);
                if (state.view === 'month') renderMonthGrid();
                if (state.view === 'week') {
                    state.weekStart = startOfWeekMonday(state.viewDate);
                    render();
                }
                if (state.view === 'day') renderDayTimeline();
            });
        }

        setView('week');
        syncNavButtons();

        if (form && form.dataset.bound !== '1') {
            form.dataset.bound = '1';
            form.addEventListener('submit', async function (e) {
                e.preventDefault();
                const draft = ItineraryService.loadDraft();
                draft.name = nameInput ? nameInput.value.trim() : draft.name;
                ItineraryService.saveDraft(draft);
                render();

                const session = AuthService.getSession();
                if (!session || !session.accessToken) {
                    setHint('Guardado localmente. Inicia sesión para guardarlo en tu cuenta.');
                    showMessage('Inicia sesión para guardar tu itinerario en tu cuenta.', 'info');
                    return;
                }

                setHint('Guardando en tu cuenta...');
                const res = await ItineraryService.saveToSupabase();
                if (!res.ok) {
                    setHint(res.message || 'No fue posible guardar en tu cuenta.');
                    showMessage(res.message || 'No fue posible guardar.', 'error');
                    return;
                }
                setHint('Itinerario guardado en tu cuenta.');
                showMessage('Itinerario guardado.', 'success');
            });
        }

        if (clearBtn && clearBtn.dataset.bound !== '1') {
            clearBtn.dataset.bound = '1';
            clearBtn.addEventListener('click', function () {
                if (!window.confirm('¿Vaciar tu itinerario?')) return;
                ItineraryService.saveDraft({ name: nameInput ? nameInput.value : '', items: [] });
                render();
                setHint('Itinerario vaciado.');
            });
        }

        if (shareBtn && shareBtn.dataset.bound !== '1') {
            shareBtn.dataset.bound = '1';
            shareBtn.addEventListener('click', function () {
                const link = ItineraryService.getShareLink();
                try {
                    navigator.clipboard.writeText(link);
                    showMessage('Enlace copiado.', 'success');
                } catch (e) {
                    showMessage('Enlace: ' + link, 'info');
                }
            });
        }

        if (mapBtn && mapBtn.dataset.bound !== '1') {
            mapBtn.dataset.bound = '1';
            mapBtn.addEventListener('click', function () {
                const url = ItineraryService.getMapLink();
                if (!url) {
                    showMessage('Agrega al menos una parada con ubicación para ver una ruta.', 'info');
                    return;
                }
                window.open(url, '_blank', 'noopener,noreferrer');
            });
        }

        render();
    }

    function initializePerfilParallax() {
        const img = document.querySelector('.perfil-parallax-img');
        const side = document.querySelector('.perfil-side-media');
        if (!img || !side) return;

        const update = () => {
            const rect = side.getBoundingClientRect();
            const viewportH = window.innerHeight || 1;
            const visible = rect.top < viewportH && rect.bottom > 0;
            if (!visible) return;

            // progress -1..1 (aprox) mientras el elemento pasa por la vista
            const mid = rect.top + rect.height / 2;
            const t = (mid - viewportH / 2) / (viewportH / 2);
            const clamped = Math.max(-1, Math.min(1, t));
            const translate = -8 + clamped * 6; // %
            img.style.transform = 'translate3d(0,' + translate.toFixed(2) + '%,0)';
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
    }

    function initializeOverlayDismiss() {
        const modal = document.getElementById('loginModal');
        const closeBtn = document.getElementById('closeModal');

        const closeModal = () => {
            if (!modal) return;
            modal.classList.remove('active');
        };

        if (closeBtn) {
            closeBtn.addEventListener('click', function (e) {
                e.preventDefault();
                closeModal();
            });
        }

        if (modal) {
            modal.addEventListener('click', function (e) {
                if (e.target === modal) closeModal();
            });
        }

        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            if (modal && modal.classList.contains('active')) closeModal();
        });
    }

    function writeStore(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function downloadJson(filename, data) {
        try {
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        } catch (err) {
        }
    }

    async function supabaseSelect(pathWithQuery) {
        const url = SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/' + pathWithQuery.replace(/^\//, '');
        const res = await fetch(url, {
            method: 'GET',
            headers: {
                apikey: SUPABASE_ANON_KEY,
                Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
            },
        });

        if (!res.ok) {
            const text = await res.text().catch(() => '');
            const err = new Error('Supabase request failed: ' + res.status + ' ' + res.statusText);
            err.status = res.status;
            err.body = text;
            throw err;
        }

        return res.json();
    }

    async function supabaseWrite(pathWithQuery, method, payload) {
        const url = SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/' + pathWithQuery.replace(/^\//, '');
        const res = await fetch(url, {
            method: method,
            headers: {
                apikey: SUPABASE_ANON_KEY,
                Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
                'Content-Type': 'application/json',
                Prefer: 'return=representation,resolution=merge-duplicates',
            },
            body: JSON.stringify(payload),
        });

        if (!res.ok) {
            const text = await res.text().catch(() => '');
            const err = new Error('Supabase write failed: ' + res.status + ' ' + res.statusText);
            err.status = res.status;
            err.body = text;
            throw err;
        }

        // Supabase devuelve array en inserts/upserts
        return res.json().catch(() => null);
    }

    async function supabaseDelete(pathWithQuery) {
        const url = SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/' + pathWithQuery.replace(/^\//, '');
        const res = await fetch(url, {
            method: 'DELETE',
            headers: {
                apikey: SUPABASE_ANON_KEY,
                Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
                Prefer: 'return=representation',
            },
        });

        if (!res.ok) {
            const text = await res.text().catch(() => '');
            const err = new Error('Supabase delete failed: ' + res.status + ' ' + res.statusText);
            err.status = res.status;
            err.body = text;
            throw err;
        }

        return res.json().catch(() => null);
    }

    async function supabaseDeleteById(table, idValue) {
        const path = table + '?id=eq.' + encodeURIComponent(String(idValue || ''));
        return supabaseDelete(path);
    }

    async function supabaseDeleteOptionalById(table, idValue) {
        try {
            const result = await supabaseDeleteById(table, idValue);
            const deleted = Array.isArray(result) ? result.length : 0;
            return {
                tableFound: true,
                deleted: deleted,
            };
        } catch (err) {
            if (err && Number(err.status) === 404) {
                return {
                    tableFound: false,
                    deleted: 0,
                };
            }
            throw err;
        }
    }

    async function supabaseUpsertSingle(table, row, conflictKey) {
        const key = conflictKey || 'id';
        const path = table + '?on_conflict=' + encodeURIComponent(key);
        return supabaseWrite(path, 'POST', [row]);
    }

    async function supabaseUpsertFirst(candidates) {
        let lastErr = null;
        let lastNon404 = null;
        for (let i = 0; i < candidates.length; i += 1) {
            const c = candidates[i];
            try {
                // eslint-disable-next-line no-await-in-loop
                return await supabaseUpsertSingle(c.table, c.row, c.conflictKey);
            } catch (err) {
                lastErr = err;
                if (err && err.status && Number(err.status) !== 404) lastNon404 = err;
            }
        }
        throw lastNon404 || lastErr || new Error('Supabase upsert failed.');
    }

    function extractMissingColumnFromError(err) {
        if (!err) return '';
        const body = String(err.body || '');
        const msg = String(err.message || '') + ' ' + body;
        const m = msg.match(/Could not find the ['"]([^'"]+)['"] column/i);
        return m ? String(m[1] || '').trim() : '';
    }

    async function supabaseUpsertAdaptive(table, row, conflictKey) {
        let payload = Object.assign({}, row || {});
        let tries = 0;
        while (tries < 10) {
            tries += 1;
            try {
                // eslint-disable-next-line no-await-in-loop
                return await supabaseUpsertSingle(table, payload, conflictKey);
            } catch (err) {
                const missing = extractMissingColumnFromError(err);
                if (!missing || !Object.prototype.hasOwnProperty.call(payload, missing)) {
                    throw err;
                }
                delete payload[missing];
            }
        }
        throw new Error('Supabase upsert adaptive failed: demasiadas columnas incompatibles.');
    }

    function isUuid(value) {
        const v = String(value || '').trim();
        return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v);
    }

    function hash32(input, seed) {
        let h = (0x811c9dc5 ^ (seed >>> 0)) >>> 0;
        const s = String(input || '');
        for (let i = 0; i < s.length; i += 1) {
            h ^= s.charCodeAt(i);
            h = Math.imul(h, 0x01000193) >>> 0;
        }
        return h >>> 0;
    }

    function stableUuidFromAny(value) {
        const src = String(value || '');
        const h1 = hash32(src, 0x243f6a88);
        const h2 = hash32(src, 0x85a308d3);
        const h3 = hash32(src, 0x13198a2e);
        const h4 = hash32(src, 0x03707344);
        const hex = [h1, h2, h3, h4].map((n) => n.toString(16).padStart(8, '0')).join('');

        const p1 = hex.slice(0, 8);
        const p2 = hex.slice(8, 12);
        const p3raw = hex.slice(12, 16);
        const p3 = '4' + p3raw.slice(1);
        const p4raw = hex.slice(16, 20);
        const variantNibble = ['8', '9', 'a', 'b'][parseInt(p4raw[0], 16) % 4];
        const p4 = variantNibble + p4raw.slice(1);
        const p5 = hex.slice(20, 32);
        return (p1 + '-' + p2 + '-' + p3 + '-' + p4 + '-' + p5).toLowerCase();
    }

    function toSupabaseId(value) {
        const raw = String(value || '').trim();
        if (isUuid(raw)) return raw.toLowerCase();
        if (!raw) return stableUuidFromAny('pc-' + Date.now() + '-' + Math.random());
        return stableUuidFromAny(raw);
    }

    async function resolveListadosIdByTipoNombre(tipo, nombre) {
        const t = String(tipo || '').trim();
        const n = String(nombre || '').trim();
        if (!t || !n) return '';
        const path = 'listados?select=id,tipo,nombre&tipo=eq.' + encodeURIComponent(t)
            + '&nombre=eq.' + encodeURIComponent(n)
            + '&limit=2';
        const rows = await supabaseSelect(path);
        if (!Array.isArray(rows) || rows.length !== 1) return '';
        const id = String(rows[0] && rows[0].id || '').trim();
        return isUuid(id) ? id : '';
    }

    async function resolveEventIdByNombre(nombre) {
        const n = String(nombre || '').trim();
        if (!n) return '';

        const candidates = [
            'listados?select=id,tipo,nombre&tipo=eq.evento&nombre=eq.' + encodeURIComponent(n) + '&limit=2',
            'listados?select=id,tipo,nombre&tipo=eq.event&nombre=eq.' + encodeURIComponent(n) + '&limit=2',
            'eventos?select=id,titulo&titulo=eq.' + encodeURIComponent(n) + '&limit=2',
            'events?select=id,nombre&nombre=eq.' + encodeURIComponent(n) + '&limit=2',
            'events?select=id,title&title=eq.' + encodeURIComponent(n) + '&limit=2',
        ];

        for (let i = 0; i < candidates.length; i += 1) {
            try {
                // eslint-disable-next-line no-await-in-loop
                const rows = await supabaseSelect(candidates[i]);
                if (!Array.isArray(rows) || rows.length !== 1) continue;
                const id = String(rows[0] && rows[0].id || '').trim();
                if (isUuid(id)) return id;
            } catch (err) {
            }
        }
        return '';
    }

    async function deleteFromListadosByResolvedName(tipo, nombre) {
        const resolvedId = await resolveListadosIdByTipoNombre(tipo, nombre);
        if (!resolvedId) {
            return { deleted: 0, tableFound: true };
        }
        return supabaseDeleteOptionalById('listados', resolvedId);
    }

    const SupabaseService = {
        async upsertEvent(row) {
            const id = toSupabaseId(row && row.id);
            const raw = Object.assign({}, row, { id: id });
            const payload = {
                id: id,
                nombre: raw.nombre || raw.title || raw.name || '',
                title: raw.title || raw.nombre || raw.name || '',
                categoria: raw.categoria || raw.category || '',
                category: raw.category || raw.categoria || '',
                fecha_inicio: raw.fecha_inicio || raw.fecha || '',
                hora_inicio: raw.hora_inicio || raw.hora || '',
                fecha_fin: raw.fecha_fin || raw.fecha || '',
                hora_fin: raw.hora_fin || raw.hora || '',
                fecha: raw.fecha || raw.fecha_inicio || '',
                hora: raw.hora || raw.hora_inicio || '',
                lugar: raw.lugar || '',
                ubicacion: raw.ubicacion || '',
                descripcion: raw.descripcion || '',
                status: raw.status || 'published',
                start_at: (raw.fecha_inicio && raw.hora_inicio) ? (raw.fecha_inicio + 'T' + raw.hora_inicio + ':00') : null,
                end_at: (raw.fecha_fin && raw.hora_fin) ? (raw.fecha_fin + 'T' + raw.hora_fin + ':00') : null,
                details: raw,
            };

            const asListados = {
                id: id,
                tipo: 'evento',
                status: payload.status || 'published',
                nombre: payload.nombre,
                summary: payload.descripcion || payload.nombre || 'Evento',
                place_id: raw.place_id || null,
                imagen: raw.imagen || raw.imagen_portada || '',
                details: payload,
            };

            return supabaseUpsertFirst([
                { table: 'listados', row: asListados, conflictKey: 'id' },
            ]);
        },
        async upsertHotel(row) {
            const id = toSupabaseId(row && row.id);
            const payload = Object.assign({}, row, { id: id });
            const asListados = {
                id: id,
                tipo: 'hotel',
                status: 'published',
                nombre: payload.nombre,
                details: payload,
            };
            return supabaseUpsertFirst([
                { table: 'listados', row: asListados, conflictKey: 'id' },
            ]);
        },
        async upsertAgency(row) {
            const id = toSupabaseId(row && row.id);
            const payload = Object.assign({}, row, { id: id });
            const asListados = {
                id: id,
                tipo: 'agency',
                status: 'published',
                nombre: payload.nombre,
                details: payload,
            };
            return supabaseUpsertFirst([
                { table: 'listados', row: asListados, conflictKey: 'id' },
            ]);
        },
        async deleteHotel(input) {
            const rawId = (input && typeof input === 'object') ? input.id : input;
            let id = isUuid(rawId) ? String(rawId).toLowerCase() : '';
            if (!id && input && typeof input === 'object') {
                id = await resolveListadosIdByTipoNombre('hotel', input.nombre);
            }
            if (!id) {
                throw new Error('No se pudo resolver el id UUID del hotel para eliminar en Supabase.');
            }
            let resListados = await supabaseDeleteOptionalById('listados', id);
            if (resListados.deleted <= 0 && input && typeof input === 'object' && input.nombre) {
                // Fallback para ids desalineados en estado local: resolver por tipo+nombre y reintentar.
                resListados = await deleteFromListadosByResolvedName('hotel', input.nombre);
            }

            const anyTableFound = resListados.tableFound;
            const deletedTotal = resListados.deleted;

            if (!anyTableFound) {
                throw new Error('No se encontró una tabla de hoteles/listados en Supabase.');
            }
            if (deletedTotal <= 0) {
                throw new Error('No se eliminó el hotel en Supabase (registro no encontrado por id).');
            }
            return true;
        },
        async deleteAgency(input) {
            const rawId = (input && typeof input === 'object') ? input.id : input;
            let id = isUuid(rawId) ? String(rawId).toLowerCase() : '';
            if (!id && input && typeof input === 'object') {
                id = await resolveListadosIdByTipoNombre('agency', input.nombre);
            }
            if (!id) {
                throw new Error('No se pudo resolver el id UUID de la agencia para eliminar en Supabase.');
            }
            let resListados = await supabaseDeleteOptionalById('listados', id);
            if (resListados.deleted <= 0 && input && typeof input === 'object' && input.nombre) {
                // Fallback para ids desalineados en estado local: resolver por tipo+nombre y reintentar.
                resListados = await deleteFromListadosByResolvedName('agency', input.nombre);
            }

            const anyTableFound = resListados.tableFound;
            const deletedTotal = resListados.deleted;

            if (!anyTableFound) {
                throw new Error('No se encontró una tabla de agencias/listados en Supabase.');
            }
            if (deletedTotal <= 0) {
                throw new Error('No se eliminó la agencia en Supabase (registro no encontrado por id).');
            }
            return true;
        },
        async deleteEvent(input) {
            const rawId = (input && typeof input === 'object') ? input.id : input;
            let id = isUuid(rawId) ? String(rawId).toLowerCase() : '';
            if (!id && input && typeof input === 'object') {
                id = await resolveEventIdByNombre(input.nombre || input.title);
            }
            if (!id) {
                throw new Error('No se pudo resolver el id UUID del evento para eliminar en Supabase.');
            }
            let resListados = await supabaseDeleteOptionalById('listados', id);
            let resEventos = await supabaseDeleteOptionalById('eventos', id);
            let resEvents = await supabaseDeleteOptionalById('events', id);

            if ((resListados.deleted + resEventos.deleted + resEvents.deleted) <= 0 && input && typeof input === 'object' && (input.nombre || input.title)) {
                const resolved = await resolveEventIdByNombre(input.nombre || input.title);
                if (resolved) {
                    resListados = await supabaseDeleteOptionalById('listados', resolved);
                    resEventos = await supabaseDeleteOptionalById('eventos', resolved);
                    resEvents = await supabaseDeleteOptionalById('events', resolved);
                }
            }

            const anyTableFound = resListados.tableFound || resEventos.tableFound || resEvents.tableFound;
            const deletedTotal = resListados.deleted + resEventos.deleted + resEvents.deleted;

            if (!anyTableFound) {
                throw new Error('No se encontró una tabla de eventos/listados en Supabase.');
            }
            if (deletedTotal <= 0) {
                throw new Error('No se eliminó el evento en Supabase (registro no encontrado por id).');
            }
            return true;
        },
    };

    async function supabaseSelectFirst(pathsWithQuery) {
        let lastErr = null;
        for (let i = 0; i < pathsWithQuery.length; i += 1) {
            try {
                // eslint-disable-next-line no-await-in-loop
                return await supabaseSelect(pathsWithQuery[i]);
            } catch (err) {
                lastErr = err;
            }
        }
        throw lastErr;
    }

    function mapEventRow(row, index) {
        const details = row.details && typeof row.details === 'object' ? row.details : {};
        const start = row.start_at || details.start_at || row.startAt || row.inicio || details.inicio || row.fecha || details.fecha || row.date || row.start_date || row.start;
        const dateObj = start ? new Date(start) : null;
        const fecha = row.fecha
            || details.fecha
            || row.fecha_inicio
            || details.fecha_inicio
            || (dateObj && !Number.isNaN(dateObj.getTime()) ? dateObj.toISOString().slice(0, 10) : '');
        const hora = row.hora
            || details.hora
            || row.hora_inicio
            || details.hora_inicio
            || (dateObj && !Number.isNaN(dateObj.getTime())
                ? dateObj.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })
                : '');

        return {
            id: row.id || row.event_id || row.uuid || (index + 1),
            nombre: row.nombre || details.nombre || row.title || details.title || row.titulo || row.name || 'Evento',
            categoria: row.categoria || details.categoria || row.category || details.category || row.tipo || 'General',
            fecha,
            fecha_inicio: row.fecha_inicio || details.fecha_inicio || fecha,
            hora_inicio: row.hora_inicio || details.hora_inicio || hora,
            fecha_fin: row.fecha_fin || details.fecha_fin || fecha,
            hora_fin: row.hora_fin || details.hora_fin || hora,
            lugar: row.lugar || details.lugar || row.place || row.location_name || row.location || row.location_text || row.ubicacion_texto || details.location_text || '',
            ubicacion: row.ubicacion || details.ubicacion || row.city || row.zone || row.location_text || row.ubicacion_texto || row.address || details.address || '',
            hora,
            descripcion: row.descripcion || details.descripcion || row.description || row.detalle || row.short_description || row.descripcion_corta || '',
            location: row.location || details.location || null,
        };
    }

    function mapHotelRow(row, index) {
        const details = row.details && typeof row.details === 'object' ? row.details : {};
        return {
            id: row.id || row.hotel_id || (index + 1),
            nombre: row.nombre || row.name || 'Hotel',
            zona: row.zona || details.zona || row.zone || 'centro',
            tipo: row.tipo || details.tipo || row.category || 'hotel',
            telefono: row.telefono || row.contact_phone || row.telefono_contacto || details.telefono || '',
            email: row.email || row.contact_email || row.correo || row.correo_contacto || details.email || '',
            direccion: row.direccion || row.address || details.direccion || '',
            imagen: normalizeImagePath(row.imagen || row.image || details.imagen || '', ''),
            precioDesde: row.precioDesde || details.precioDesde || row.price_from || '',
            destaque: row.destaque || details.destaque || row.highlight || '',
            puntuacion: row.puntuacion || details.puntuacion || row.rating || '',
        };
    }

    function mapAgencyRow(row, index) {
        const details = row.details && typeof row.details === 'object' ? row.details : {};
        return {
            id: row.id || row.agency_id || (index + 1),
            nombre: row.nombre || row.name || 'Agencia',
            telefono: row.telefono || row.contact_phone || row.telefono_contacto || details.telefono || '',
            email: row.email || row.contact_email || row.correo || row.correo_contacto || details.email || '',
            horario: row.horario || details.horario || '',
            especialidad: row.especialidad || details.especialidad || row.specialty || '',
        };
    }

    function mapSupportChannelRow(row, index) {
        const details = row.details && typeof row.details === 'object' ? row.details : {};
        return {
            id: row.id || row.channel_id || (index + 1),
            canal: row.canal || row.name || row.channel || 'Canal',
            telefono: row.telefono || row.contact_phone || row.telefono_contacto || details.telefono || '',
            correo: row.correo || row.email || row.contact_email || row.correo_contacto || details.correo || '',
            horario: row.horario || details.horario || '',
        };
    }

    function mapAttractionRow(row, index) {
        return {
            id: row.id || (index + 1),
            nombre: row.nombre || row.name || row.title || 'Atractivo',
            categoria: row.categoria || row.category || 'General',
            ubicacion: row.ubicacion || row.location || row.city || '',
            descripcion: row.descripcion || row.description || '',
            contacto: row.contacto || row.contact || row.contact_phone || '',
            imagen: normalizeImagePath(row.imagen || row.image || '', ''),
            gancho: row.gancho || row.highlight || '',
        };
    }

    async function syncSupabaseToLocalDB() {
        const path = (window.location.pathname || '').split('/').pop() || '';
        const isAdminSurface = path === 'admin-dashboard.html' || path === 'admin-login.html';
        const hasDynamicSurface = Boolean(
            document.getElementById('calendar-grid')
            || document.getElementById('eventosTuristicosGrid')
            || document.getElementById('atractivosGrid')
            || document.getElementById('hotelesResultados')
            || document.getElementById('agenciasGrid')
            || document.getElementById('canalesAtencion')
            || document.getElementById('hotelesGrid')
            || document.getElementById('eventosGrid')
            || document.getElementById('agenciasTools')
            || isAdminSurface
        );
        if (!hasDynamicSurface) return { loaded: false, connected: false };

        const loaded = {
            attractions: false,
            events: false,
            hotels: false,
            agencies: false,
            supportChannels: false,
        };
        let connected = false;

        try {
            const rawAttractions = await supabaseSelectFirst(['atractivos?select=*', 'attractions?select=*']);
            if (Array.isArray(rawAttractions)) {
                SupabaseCache.attractions = rawAttractions.map(mapAttractionRow);
                loaded.attractions = true;
                connected = true;
            }
        } catch (err) {
        }

        try {
            const rawEvents = await supabaseSelectFirst([
                'listados?select=*&tipo=eq.evento',
                'listados?select=*&tipo=eq.event',
                'eventos?select=*',
                'events?select=*',
            ]);
            if (Array.isArray(rawEvents)) {
                SupabaseCache.events = rawEvents.map(mapEventRow);
                loaded.events = true;
                connected = true;
            }
        } catch (err) {
        }

        let rawHotels = null;
        try {
            rawHotels = await supabaseSelectFirst([
                'listados?select=*&tipo=eq.hotel',
                'listados?select=*&type=eq.hotel',
            ]);
        } catch (err) {
            rawHotels = null;
        }

        if (Array.isArray(rawHotels)) {
            SupabaseCache.hotels = rawHotels.map(mapHotelRow);
            loaded.hotels = true;
            connected = true;
        }

        let rawAgencies = null;
        try {
            rawAgencies = await supabaseSelectFirst([
                'listados?select=*&tipo=eq.agency',
                'listados?select=*&tipo=eq.agencia',
                'listados?select=*&type=eq.agency',
            ]);
        } catch (err) {
            rawAgencies = null;
        }

        if (Array.isArray(rawAgencies)) {
            SupabaseCache.agencies = rawAgencies.map(mapAgencyRow);
            loaded.agencies = true;
            connected = true;
        }

        let rawSupport = null;
        try {
            rawSupport = await supabaseSelect('support_channels?select=*');
        } catch (err) {
            rawSupport = null;
        }

        if (!rawSupport) {
            try {
                rawSupport = await supabaseSelect('supportChannels?select=*');
            } catch (err) {
                rawSupport = null;
            }
        }

        if (!rawSupport) {
            try {
                rawSupport = await supabaseSelectFirst(['listados?select=*&tipo=eq.support_channel', 'listings?select=*&type=eq.support_channel', 'listados?select=*&type=eq.support_channel']);
            } catch (err) {
                rawSupport = null;
            }
        }

        if (Array.isArray(rawSupport)) {
            SupabaseCache.supportChannels = rawSupport.map(mapSupportChannelRow);
            loaded.supportChannels = true;
            connected = true;
        }

        return { loaded: Object.values(loaded).some(Boolean), connected: connected, detail: loaded };
    }

    const LocalDB = {
        ensureSeedData() {
            if (localStorage.getItem(STORAGE_KEYS.supabaseMode) === '1') {
                return;
            }
            const seeded = localStorage.getItem(STORAGE_KEYS.seeded);
            if (!seeded) {
                writeStore(STORAGE_KEYS.attractions, SeedData.attractions);
                writeStore(STORAGE_KEYS.hotels, SeedData.hotels);
                writeStore(STORAGE_KEYS.agencies, SeedData.agencies);
                writeStore(STORAGE_KEYS.events, SeedData.events);
                writeStore(STORAGE_KEYS.supportChannels, SeedData.supportChannels);
                writeStore(STORAGE_KEYS.contactRequests, SeedData.contactRequests);
                writeStore(STORAGE_KEYS.recoveryTokens, SeedData.recoveryTokens);
                writeStore(STORAGE_KEYS.recoveryAttempts, SeedData.recoveryAttempts);
                writeStore(STORAGE_KEYS.recoveryOutbox, SeedData.recoveryOutbox);
                writeStore(STORAGE_KEYS.users, SeedData.users);
                writeStore(STORAGE_KEYS.itineraries, []);
                localStorage.setItem(STORAGE_KEYS.seeded, '1');
            }
        },
        exportSnapshot() {
            return {
                version: 1,
                capturedAt: new Date().toISOString(),
                data: {
                    attractions: readStore(STORAGE_KEYS.attractions, []),
                    hotels: readStore(STORAGE_KEYS.hotels, []),
                    agencies: readStore(STORAGE_KEYS.agencies, []),
                    events: readStore(STORAGE_KEYS.events, []),
                    supportChannels: readStore(STORAGE_KEYS.supportChannels, []),
                    contactRequests: readStore(STORAGE_KEYS.contactRequests, []),
                },
            };
        },
        clearMockData() {
            [
                STORAGE_KEYS.seeded,
                STORAGE_KEYS.attractions,
                STORAGE_KEYS.hotels,
                STORAGE_KEYS.agencies,
                STORAGE_KEYS.events,
                STORAGE_KEYS.supportChannels,
                STORAGE_KEYS.contactRequests,
                STORAGE_KEYS.recoveryTokens,
                STORAGE_KEYS.recoveryAttempts,
                STORAGE_KEYS.recoveryOutbox,
                STORAGE_KEYS.users,
            ].forEach((key) => {
                try {
                    localStorage.removeItem(key);
                } catch (err) {
                }
            });
            localStorage.setItem(STORAGE_KEYS.supabaseMode, '1');
        },
        repairMissingCollections() {
            if (!Array.isArray(readStore(STORAGE_KEYS.attractions, null))) writeStore(STORAGE_KEYS.attractions, SeedData.attractions);
            if (!Array.isArray(readStore(STORAGE_KEYS.hotels, null))) writeStore(STORAGE_KEYS.hotels, SeedData.hotels);
            if (!Array.isArray(readStore(STORAGE_KEYS.agencies, null))) writeStore(STORAGE_KEYS.agencies, SeedData.agencies);
            if (!Array.isArray(readStore(STORAGE_KEYS.events, null))) writeStore(STORAGE_KEYS.events, SeedData.events);
            if (!Array.isArray(readStore(STORAGE_KEYS.supportChannels, null))) writeStore(STORAGE_KEYS.supportChannels, SeedData.supportChannels);
            if (!Array.isArray(readStore(STORAGE_KEYS.contactRequests, null))) writeStore(STORAGE_KEYS.contactRequests, []);
            if (!Array.isArray(readStore(STORAGE_KEYS.recoveryTokens, null))) writeStore(STORAGE_KEYS.recoveryTokens, []);
            if (!Array.isArray(readStore(STORAGE_KEYS.recoveryAttempts, null))) writeStore(STORAGE_KEYS.recoveryAttempts, []);
            if (!Array.isArray(readStore(STORAGE_KEYS.recoveryOutbox, null))) writeStore(STORAGE_KEYS.recoveryOutbox, []);
            if (!Array.isArray(readStore(STORAGE_KEYS.users, null))) writeStore(STORAGE_KEYS.users, SeedData.users);
            if (!Array.isArray(readStore(STORAGE_KEYS.itineraries, null))) writeStore(STORAGE_KEYS.itineraries, []);
        },
        migrateEventLocations() {
            const current = this.getEvents();
            const catalog = SeedData.events;
            const byId = new Map(catalog.map((row) => [row.id, row]));
            let changed = false;

            const next = current.map((event) => {
                const seed = byId.get(event.id);
                if (!seed) return event;
                if (!event.ubicacion && seed.ubicacion) {
                    changed = true;
                    return Object.assign({}, event, { ubicacion: seed.ubicacion });
                }
                return event;
            });

            if (changed) writeStore(STORAGE_KEYS.events, next);
        },
        migrateHotelCommercialFields() {
            const current = this.getHotels();
            const catalog = SeedData.hotels;
            const byId = new Map(catalog.map((row) => [row.id, row]));
            let changed = false;

            const next = current.map((hotel) => {
                const seed = byId.get(hotel.id);
                if (!seed) return hotel;

                const patch = {};
                if (!hotel.precioDesde && seed.precioDesde) patch.precioDesde = seed.precioDesde;
                if (!hotel.destaque && seed.destaque) patch.destaque = seed.destaque;
                if (!hotel.puntuacion && seed.puntuacion) patch.puntuacion = seed.puntuacion;
                if (!hotel.imagen && seed.imagen) patch.imagen = seed.imagen;

                if (Object.keys(patch).length) {
                    changed = true;
                    return Object.assign({}, hotel, patch);
                }
                return hotel;
            });

            if (changed) writeStore(STORAGE_KEYS.hotels, next);
        },
        pruneTestingLocalData() {
            if (localStorage.getItem(STORAGE_KEYS.testingCleanupDone) === '1') return;

            const allowedByEmail = new Map(SeedData.users.map((u) => [normalizeToken(u.email), u]));
            const allowedByUsername = new Map(SeedData.users.map((u) => [normalizeToken(u.username), u]));
            const cleanUsers = SeedData.users.map((seedUser) => {
                const current = this.getUsers().find((u) => normalizeToken(u.email) === normalizeToken(seedUser.email)
                    || normalizeToken(u.username) === normalizeToken(seedUser.username));
                return Object.assign({}, seedUser, {
                    createdAt: current?.createdAt || seedUser.createdAt,
                    updatedAt: current?.updatedAt,
                });
            });

            const filteredUsers = this.getUsers().filter((u) => {
                return allowedByEmail.has(normalizeToken(u.email)) || allowedByUsername.has(normalizeToken(u.username));
            });

            if (filteredUsers.length !== cleanUsers.length) {
                this.saveUsers(cleanUsers);
            } else {
                this.saveUsers(cleanUsers);
            }

            // Limpiar artefactos temporales de pruebas.
            writeStore(STORAGE_KEYS.recoveryTokens, []);
            writeStore(STORAGE_KEYS.recoveryAttempts, []);
            writeStore(STORAGE_KEYS.recoveryOutbox, []);
            writeStore(STORAGE_KEYS.contactRequests, SeedData.contactRequests);

            const session = readStore(STORAGE_KEYS.session, null);
            if (session) {
                const validSession = cleanUsers.find((u) => u.id === session.userId);
                if (!validSession) localStorage.removeItem(STORAGE_KEYS.session);
            }

            localStorage.setItem(STORAGE_KEYS.testingCleanupDone, '1');
        },
        getAttractions() {
            if (localStorage.getItem(STORAGE_KEYS.supabaseMode) === '1' && Array.isArray(SupabaseCache.attractions)) return SupabaseCache.attractions;
            return readStore(STORAGE_KEYS.attractions, []);
        },
        getHotels() {
            if (localStorage.getItem(STORAGE_KEYS.supabaseMode) === '1' && Array.isArray(SupabaseCache.hotels)) return SupabaseCache.hotels;
            return readStore(STORAGE_KEYS.hotels, []);
        },
        saveHotels(hotels) {
            writeStore(STORAGE_KEYS.hotels, hotels);
            SupabaseCache.hotels = Array.isArray(hotels) ? hotels.slice() : [];
        },
        getAgencies() {
            if (localStorage.getItem(STORAGE_KEYS.supabaseMode) === '1' && Array.isArray(SupabaseCache.agencies)) return SupabaseCache.agencies;
            return readStore(STORAGE_KEYS.agencies, []);
        },
        saveAgencies(agencies) {
            writeStore(STORAGE_KEYS.agencies, agencies);
            SupabaseCache.agencies = Array.isArray(agencies) ? agencies.slice() : [];
        },
        getEvents() {
            if (localStorage.getItem(STORAGE_KEYS.supabaseMode) === '1' && Array.isArray(SupabaseCache.events)) return SupabaseCache.events;
            return readStore(STORAGE_KEYS.events, []);
        },
        saveEvents(events) {
            writeStore(STORAGE_KEYS.events, events);
            SupabaseCache.events = Array.isArray(events) ? events.slice() : [];
        },
        getSupportChannels() {
            if (localStorage.getItem(STORAGE_KEYS.supabaseMode) === '1' && Array.isArray(SupabaseCache.supportChannels)) return SupabaseCache.supportChannels;
            return readStore(STORAGE_KEYS.supportChannels, []);
        },
        getContactRequests() { return readStore(STORAGE_KEYS.contactRequests, []); },
        saveContactRequests(requests) { writeStore(STORAGE_KEYS.contactRequests, requests); },
        getRecoveryTokens() { return readStore(STORAGE_KEYS.recoveryTokens, []); },
        saveRecoveryTokens(tokens) { writeStore(STORAGE_KEYS.recoveryTokens, tokens); },
        getRecoveryAttempts() { return readStore(STORAGE_KEYS.recoveryAttempts, []); },
        saveRecoveryAttempts(attempts) { writeStore(STORAGE_KEYS.recoveryAttempts, attempts); },
        getRecoveryOutbox() { return readStore(STORAGE_KEYS.recoveryOutbox, []); },
        saveRecoveryOutbox(rows) { writeStore(STORAGE_KEYS.recoveryOutbox, rows); },
        getItineraries() { return readStore(STORAGE_KEYS.itineraries, []); },
        saveItineraries(itineraries) { writeStore(STORAGE_KEYS.itineraries, itineraries); },
        saveContactRequest(request) {
            const current = this.getContactRequests();
            current.unshift(request);
            writeStore(STORAGE_KEYS.contactRequests, current);
        },
        getUsers() { return readStore(STORAGE_KEYS.users, []); },
        saveUsers(users) { writeStore(STORAGE_KEYS.users, users); },
    };

    function normalizeToken(value) {
        return String(value || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }

    function showMessage(message, type) {
        const id = 'pc-toast';
        let toast = document.getElementById(id);
        if (!toast) {
            toast = document.createElement('div');
            toast.id = id;
            toast.style.position = 'fixed';
            toast.style.right = '20px';
            toast.style.bottom = '20px';
            toast.style.padding = '12px 16px';
            toast.style.borderRadius = '8px';
            toast.style.zIndex = '9999';
            toast.style.fontFamily = 'Montserrat, sans-serif';
            toast.style.fontSize = '12px';
            toast.style.maxWidth = '360px';
            toast.style.boxShadow = '0 10px 24px rgba(0,0,0,0.35)';
            toast.style.whiteSpace = 'pre-wrap';
            toast.style.lineHeight = '1.45';

            const text = document.createElement('div');
            text.id = 'pc-toast-text';
            toast.appendChild(text);

            const actions = document.createElement('div');
            actions.id = 'pc-toast-actions';
            actions.style.display = 'none';
            actions.style.marginTop = '8px';
            actions.style.gap = '8px';
            actions.style.alignItems = 'center';

            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.id = 'pc-toast-copy-btn';
            copyBtn.textContent = 'Copiar error';
            copyBtn.style.border = '1px solid rgba(255,255,255,0.45)';
            copyBtn.style.background = 'rgba(255,255,255,0.12)';
            copyBtn.style.color = '#fff';
            copyBtn.style.borderRadius = '6px';
            copyBtn.style.padding = '6px 10px';
            copyBtn.style.cursor = 'pointer';
            copyBtn.style.fontFamily = 'inherit';
            copyBtn.style.fontSize = '11px';
            copyBtn.style.fontWeight = '700';
            copyBtn.style.letterSpacing = '0.2px';
            copyBtn.addEventListener('click', async function() {
                const raw = String(toast.dataset.rawMessage || '');
                if (!raw) return;
                const copyWithFallback = async function(textValue) {
                    try {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                            await navigator.clipboard.writeText(textValue);
                            return true;
                        }
                    } catch (e) {
                    }
                    try {
                        const ta = document.createElement('textarea');
                        ta.value = textValue;
                        ta.setAttribute('readonly', 'readonly');
                        ta.style.position = 'fixed';
                        ta.style.opacity = '0';
                        document.body.appendChild(ta);
                        ta.select();
                        const ok = document.execCommand('copy');
                        ta.remove();
                        return Boolean(ok);
                    } catch (e) {
                        return false;
                    }
                };

                const ok = await copyWithFallback(raw);
                const previous = copyBtn.textContent;
                copyBtn.textContent = ok ? 'Copiado' : 'No se pudo copiar';
                window.setTimeout(function() {
                    copyBtn.textContent = previous;
                }, 1400);
            });

            actions.appendChild(copyBtn);
            toast.appendChild(actions);
            document.body.appendChild(toast);
        }

        const textNode = document.getElementById('pc-toast-text');
        const actionsNode = document.getElementById('pc-toast-actions');

        if (type === 'error') {
            toast.style.background = '#b42318';
            toast.style.color = '#fff';
        } else if (type === 'success') {
            toast.style.background = '#157347';
            toast.style.color = '#fff';
        } else {
            toast.style.background = '#0a2647';
            toast.style.color = '#fff';
        }

        const finalMessage = String(message || '');
        if (textNode) textNode.textContent = finalMessage;
        else toast.textContent = finalMessage;

        toast.dataset.rawMessage = finalMessage;
        if (actionsNode) {
            actionsNode.style.display = type === 'error' ? 'flex' : 'none';
        }

        toast.hidden = false;
        window.clearTimeout(toast._timer);
        toast._timer = window.setTimeout(() => { toast.hidden = true; }, 2800);
    }

    function normalizeAuthErrorMessage(message) {
        const raw = String(message || '').trim();
        if (!raw) return 'Ocurrió un error. Intenta de nuevo.';
        const norm = raw.toLowerCase();

        if (norm.includes('email rate limit exceeded')) {
            return 'Has alcanzado el límite de correos por ahora. Espera unos minutos e inténtalo de nuevo.';
        }
        if (norm.includes('rate limit') && norm.includes('email')) {
            return 'Has alcanzado el límite de correos por ahora. Espera unos minutos e inténtalo de nuevo.';
        }
        if (norm.includes('user already registered') || norm.includes('already registered')) {
            return 'Este correo ya está registrado. Si no confirmaste tu cuenta, revisa tu correo (o spam) para confirmar.';
        }
        if (norm.includes('invalid login credentials')) {
            return 'Correo o contraseña incorrectos.';
        }
        if (norm.includes('email not confirmed') || norm.includes('not confirmed')) {
            return 'Tu correo aún no está confirmado. Revisa tu bandeja de entrada o spam y confirma tu cuenta.';
        }
        if (norm.includes('password') && norm.includes('should be')) {
            return 'La contraseña no cumple los requisitos. Intenta con una más segura.';
        }
        if (norm.includes('invalid') && norm.includes('email')) {
            return 'Ingresa un correo válido.';
        }

        return raw;
    }

    function safeJsonParse(raw, fallback) {
        try {
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function getEventStartDate(ev) {
        return String((ev && (ev.fecha_inicio || ev.fecha)) || '').trim();
    }

    function getEventStartTime(ev) {
        return String((ev && (ev.hora_inicio || ev.hora)) || '').trim();
    }

    function getEventEndDate(ev) {
        const end = String((ev && ev.fecha_fin) || '').trim();
        const start = getEventStartDate(ev);
        return end || start;
    }

    function getEventEndTime(ev) {
        const end = String((ev && ev.hora_fin) || '').trim();
        const start = getEventStartTime(ev);
        return end || start;
    }

    function fromBase64Url(text) {
        try {
            const raw = String(text || '').replace(/-/g, '+').replace(/_/g, '/');
            const padded = raw + '==='.slice((raw.length + 3) % 4);
            return decodeURIComponent(escape(atob(padded)));
        } catch (e) {
            return '';
        }
    }

    function toBase64Url(text) {
        try {
            const encoded = btoa(unescape(encodeURIComponent(String(text || ''))));
            return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
        } catch (e) {
            return '';
        }
    }

    const ItineraryService = {
        loadDraft() {
            const fallback = { name: '', items: [], updatedAt: Date.now() };
            return safeJsonParse(localStorage.getItem(STORAGE_KEYS.itineraryDraft), fallback) || fallback;
        },
        saveDraft(draft) {
            const next = {
                name: String(draft && draft.name ? draft.name : ''),
                items: Array.isArray(draft && draft.items) ? draft.items : [],
                updatedAt: Date.now(),
            };
            localStorage.setItem(STORAGE_KEYS.itineraryDraft, JSON.stringify(next));

            try {
                const session = AuthService.getSession();
                if (session && session.userId) {
                    const current = LocalDB.getItineraries();
                    const list = Array.isArray(current) ? current.slice() : [];
                    const existingIdx = list.findIndex((row) => row && String(row.ownerUserId) === String(session.userId));
                    const snapshot = {
                        id: existingIdx >= 0 && list[existingIdx] && list[existingIdx].id ? list[existingIdx].id : String(session.userId),
                        ownerUserId: String(session.userId),
                        ownerEmail: String(session.email || ''),
                        ownerName: String(((session.nombre || '') + ' ' + (session.apellido || '')).trim() || session.username || session.email || ''),
                        nombre: String(next.name || 'Mi itinerario'),
                        items: Array.isArray(next.items) ? next.items : [],
                        updatedAt: next.updatedAt,
                    };
                    if (existingIdx >= 0) list[existingIdx] = snapshot;
                    else list.unshift(snapshot);
                    LocalDB.saveItineraries(list);
                }
            } catch (e) {
            }

            return next;
        },
        clearDraft() {
            localStorage.removeItem(STORAGE_KEYS.itineraryDraft);
        },
        addItem(item) {
            const draft = this.loadDraft();
            const id = String(item && item.refId ? item.refId : '');
            const type = String(item && item.type ? item.type : '');
            if (!id || !type) return draft;

            const exists = draft.items.some((x) => x.type === type && x.refId === id);
            if (exists) return draft;

            let targetDay = null;
            let eventSnapshot = null;
            if (type === 'evento') {
                try {
                    const ev =
                        LocalDB.getEvents().find((e) => String(e && e.id) === id) ||
                        LocalDB.getEvents().find((e) => String(e && e.nombre || '').trim() === id) ||
                        null;

                    if (ev && ev.fecha) {
                        const dt = new Date(String(ev.fecha) + 'T00:00:00');
                        if (!Number.isNaN(dt.getTime())) {
                            // Convertir JS getDay (Dom=0..Sab=6) a Lun=0..Dom=6
                            targetDay = (dt.getDay() + 6) % 7;
                        }

                        eventSnapshot = {
                            fecha: String(ev.fecha || ''),
                            hora: String(ev.hora || ''),
                            ubicacion: String(ev.ubicacion || ev.lugar || ''),
                        };
                    } else {
                        const metaDateMatch = String(item && item.meta || '').match(/\b(\d{4}-\d{2}-\d{2})\b/);
                        const fallbackFecha = String(item && item.fecha || (metaDateMatch ? metaDateMatch[1] : '') || '').trim();
                        if (fallbackFecha) {
                            const dt = new Date(String(fallbackFecha) + 'T00:00:00');
                            if (!Number.isNaN(dt.getTime())) {
                                targetDay = (dt.getDay() + 6) % 7;
                            }
                            eventSnapshot = {
                                fecha: fallbackFecha,
                                hora: String(item && item.hora || ''),
                                ubicacion: String(item && item.ubicacion || ''),
                            };
                        }
                    }
                } catch (e) {
                }
            }

            if (targetDay === null) {
                const counts = new Array(7).fill(0);
                (draft.items || []).forEach((x) => {
                    const d = Number(x.day);
                    if (Number.isFinite(d) && d >= 0 && d <= 6) counts[d] += 1;
                });
                let minDay = 0;
                for (let d = 1; d < 7; d += 1) {
                    if (counts[d] < counts[minDay]) minDay = d;
                }
                targetDay = minDay;
            }

            draft.items.unshift({
                type: type,
                refId: id,
                title: String(item.title || ''),
                meta: String(item.meta || ''),
                day: targetDay,
                fecha: eventSnapshot && eventSnapshot.fecha ? eventSnapshot.fecha : undefined,
                hora: eventSnapshot && eventSnapshot.hora ? eventSnapshot.hora : undefined,
                ubicacion: eventSnapshot && eventSnapshot.ubicacion ? eventSnapshot.ubicacion : undefined,
                createdAt: Date.now(),
            });
            return this.saveDraft(draft);
        },
        removeItem(type, refId) {
            const draft = this.loadDraft();
            draft.items = draft.items.filter((x) => !(x.type === type && x.refId === refId));
            return this.saveDraft(draft);
        },
        getShareLink() {
            const draft = this.loadDraft();
            const payload = {
                n: String(draft.name || 'Mi itinerario'),
                i: (draft.items || []).slice(0, 25).map((x) => ({
                    t: x.type,
                    r: x.refId,
                    title: x.title,
                    meta: x.meta,
                })),
            };
            const packed = toBase64Url(JSON.stringify(payload));
            const base = String(window.location.origin || '') === 'null' ? 'http://localhost:5500' : window.location.origin;
            return base + '/itinerario.html#itinerario=' + packed;
        },
        importFromHash(hash) {
            const raw = String(hash || '').trim();
            const match = raw.match(/itinerario=([^&]+)/i);
            if (!match) return null;
            const json = fromBase64Url(match[1]);
            const payload = safeJsonParse(json, null);
            if (!payload || !payload.i) return null;
            const next = {
                name: String(payload.n || 'Mi itinerario'),
                items: Array.isArray(payload.i)
                    ? payload.i.map((x) => ({
                        type: String(x.t || ''),
                        refId: String(x.r || ''),
                        title: String(x.title || ''),
                        meta: String(x.meta || ''),
                        createdAt: Date.now(),
                    })).filter((x) => x.type && x.refId)
                    : [],
                updatedAt: Date.now(),
            };
            return this.saveDraft(next);
        },
        getMapLink() {
            const draft = this.loadDraft();
            const parts = (draft.items || [])
                .map((x) => {
                    const meta = String(x.meta || '');
                    const last = meta.split(' - ').pop();
                    return String(last || '').trim();
                })
                .filter(Boolean);

            if (!parts.length) return '';

            const origin = parts[0] + ', Barranquilla';
            const destination = parts[parts.length - 1] + ', Barranquilla';
            const waypoints = parts.slice(1, -1).map((p) => p + ', Barranquilla').join('|');

            let url = 'https://www.google.com/maps/dir/?api=1';
            url += '&origin=' + encodeURIComponent(origin);
            url += '&destination=' + encodeURIComponent(destination);
            if (waypoints) url += '&waypoints=' + encodeURIComponent(waypoints);
            url += '&travelmode=walking';
            return url;
        },
        getMapEmbedLink() {
            const url = this.getMapLink();
            if (!url) return '';
            if (url.indexOf('output=embed') >= 0) return url;
            return url + '&output=embed';
        },
        async saveToSupabase() {
            const session = AuthService.getSession();
            if (!session || !session.accessToken || !session.userId) {
                return { ok: false, reason: 'auth' };
            }

            const draft = this.loadDraft();
            const name = String(draft.name || '').trim() || 'Mi itinerario';

            try {
                const headers = {
                    apikey: SUPABASE_ANON_KEY,
                    Authorization: 'Bearer ' + session.accessToken,
                    'Content-Type': 'application/json',
                };

                const itRes = await fetch(SUPABASE_URL + '/rest/v1/itinerarios', {
                    method: 'POST',
                    headers: {
                        ...headers,
                        Prefer: 'resolution=merge-duplicates,return=representation',
                    },
                    body: JSON.stringify({
                        user_id: session.userId,
                        nombre: name,
                        updated_at: new Date().toISOString(),
                    }),
                });

                const itPayload = await itRes.json().catch(() => null);
                if (!itRes.ok) {
                    const msg = itPayload && itPayload.message ? itPayload.message : 'No fue posible guardar el itinerario.';
                    return { ok: false, reason: 'api', message: msg };
                }

                const itinerary = Array.isArray(itPayload) ? itPayload[0] : itPayload;
                const itineraryId = itinerary && itinerary.id ? itinerary.id : null;
                if (!itineraryId) return { ok: false, reason: 'api', message: 'Respuesta inválida al guardar itinerario.' };

                // Reemplazo simple: borrar items y volverlos a insertar
                await fetch(SUPABASE_URL + '/rest/v1/itinerario_items?itinerario_id=eq.' + encodeURIComponent(itineraryId), {
                    method: 'DELETE',
                    headers: headers,
                });

                const items = (draft.items || []).map((x, idx) => ({
                    itinerario_id: itineraryId,
                    tipo: x.type,
                    ref_id: x.refId,
                    titulo: x.title,
                    meta: x.meta,
                    orden: idx,
                }));

                if (items.length) {
                    const itemsRes = await fetch(SUPABASE_URL + '/rest/v1/itinerario_items', {
                        method: 'POST',
                        headers: { ...headers, Prefer: 'return=minimal' },
                        body: JSON.stringify(items),
                    });
                    if (!itemsRes.ok) {
                        return { ok: false, reason: 'api', message: 'Itinerario guardado, pero no fue posible guardar los elementos.' };
                    }
                }

                return { ok: true };
            } catch (e) {
                return { ok: false, reason: 'network', message: 'Error de red al guardar itinerario.' };
            }
        },
    };

    // Permite reutilizar el toast desde scripts inline en paginas externas al modulo.
    window.showMessage = showMessage;

    function computeHash(text) {
        let hash = 0;
        const source = String(text || '');
        for (let i = 0; i < source.length; i += 1) {
            hash = ((hash << 5) - hash) + source.charCodeAt(i);
            hash |= 0;
        }
        return String(hash);
    }

    function randomRecoveryCode() {
        return String(Math.floor(100000 + Math.random() * 900000));
    }

    const RecoveryService = {
        REQUEST_WINDOW_MS: 15 * 60 * 1000,
        CODE_TTL_MS: 15 * 60 * 1000,
        MAX_REQUESTS: 3,
        MAX_CODE_TRIES: 5,

        getNormalizedEmail(email) {
            return normalizeToken(email);
        },

        registerRequestAttempt(emailNorm) {
            const attempts = LocalDB.getRecoveryAttempts();
            const now = Date.now();
            const current = attempts.find((row) => row.emailNorm === emailNorm);

            if (!current) {
                attempts.push({ emailNorm: emailNorm, count: 1, windowStart: now });
                LocalDB.saveRecoveryAttempts(attempts);
                return true;
            }

            if ((now - current.windowStart) > this.REQUEST_WINDOW_MS) {
                current.count = 1;
                current.windowStart = now;
                LocalDB.saveRecoveryAttempts(attempts);
                return true;
            }

            current.count += 1;
            LocalDB.saveRecoveryAttempts(attempts);
            return current.count <= this.MAX_REQUESTS;
        },

        clearExpiredTokens() {
            const now = Date.now();
            const active = LocalDB.getRecoveryTokens().filter((row) => !row.usedAt && row.expiresAt > now);
            LocalDB.saveRecoveryTokens(active);
        },

        createResetRequest(email) {
            const emailNorm = this.getNormalizedEmail(email);
            const allowed = this.registerRequestAttempt(emailNorm);
            const user = AuthService.findUserByEmail(email);

            if (!allowed) {
                return { accepted: true, genericMessage: 'Si existe una cuenta, enviaremos instrucciones de recuperacion.' };
            }

            if (!user) {
                return { accepted: true, genericMessage: 'Si existe una cuenta, enviaremos instrucciones de recuperacion.' };
            }

            this.clearExpiredTokens();

            const code = randomRecoveryCode();
            const now = Date.now();
            const record = {
                id: Date.now(),
                userId: user.id,
                emailNorm: emailNorm,
                codeHash: computeHash(emailNorm + ':' + code),
                expiresAt: now + this.CODE_TTL_MS,
                createdAt: now,
                triesLeft: this.MAX_CODE_TRIES,
                usedAt: null,
            };

            const tokens = LocalDB.getRecoveryTokens().filter((row) => row.emailNorm !== emailNorm || row.usedAt);
            tokens.unshift(record);
            LocalDB.saveRecoveryTokens(tokens);

            const outbox = LocalDB.getRecoveryOutbox();
            outbox.unshift({
                email: user.email,
                code: code,
                createdAt: now,
                expiresAt: record.expiresAt,
            });
            LocalDB.saveRecoveryOutbox(outbox.slice(0, 10));

            return {
                accepted: true,
                genericMessage: 'Si existe una cuenta, enviaremos instrucciones de recuperacion.',
                hasLocalCode: true,
                localCode: code,
            };
        },

        consumeCode(email, code, newPassword) {
            const emailNorm = this.getNormalizedEmail(email);
            this.clearExpiredTokens();
            const tokens = LocalDB.getRecoveryTokens();
            const token = tokens.find((row) => row.emailNorm === emailNorm && !row.usedAt);
            if (!token) return { success: false, message: 'Codigo invalido o expirado.' };

            if (token.triesLeft <= 0) {
                token.usedAt = Date.now();
                LocalDB.saveRecoveryTokens(tokens);
                return { success: false, message: 'Codigo invalido o expirado.' };
            }

            const expected = computeHash(emailNorm + ':' + String(code || '').trim());
            if (expected !== token.codeHash) {
                token.triesLeft -= 1;
                if (token.triesLeft <= 0) token.usedAt = Date.now();
                LocalDB.saveRecoveryTokens(tokens);
                return { success: false, message: 'Codigo invalido o expirado.' };
            }

            const user = AuthService.findUserByEmail(String(email || '').trim());
            if (!user) {
                token.usedAt = Date.now();
                LocalDB.saveRecoveryTokens(tokens);
                return { success: false, message: 'No fue posible completar la recuperacion.' };
            }

            const ok = AuthService.updatePasswordByEmail(user.email, newPassword);
            if (!ok) return { success: false, message: 'No fue posible completar la recuperacion.' };

            token.usedAt = Date.now();
            LocalDB.saveRecoveryTokens(tokens);
            return { success: true, message: 'Contrasena actualizada correctamente.' };
        },
    };

    const AuthService = {
        async register(userData) {
            try {
                const email = String(userData.email || '').trim();
                const password = String(userData.password || '');
                if (!email || !password) return { success: false, message: 'Correo y contraseña son obligatorios.' };
                if (!/^\S+@\S+\.\S+$/.test(email)) return { success: false, message: 'Ingresa un correo válido.' };

                const redirectTo = this.getEmailRedirectTo();
                const meta = {
                    username: String(userData.username || '').trim(),
                    nombre: String(userData.nombre || '').trim(),
                    apellido: String(userData.apellido || '').trim(),
                };
                const res = await fetch(SUPABASE_URL + '/auth/v1/signup', {
                    method: 'POST',
                    headers: {
                        apikey: SUPABASE_ANON_KEY,
                        Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password,
                        // Compatibilidad: algunos entornos respetan data en top-level.
                        data: meta,
                        options: {
                            emailRedirectTo: redirectTo,
                            data: meta,
                        },
                    }),
                });

                const payload = await res.json().catch(() => null);
                if (!res.ok) {
                    const msg = payload && payload.msg ? payload.msg : payload && payload.error_description ? payload.error_description : 'No fue posible registrar.';
                    return { success: false, message: normalizeAuthErrorMessage(msg) };
                }

                if (!payload || !payload.user) {
                    return { success: false, message: 'Registro incompleto. Verifica la configuración de Auth (Email) y vuelve a intentar.' };
                }

                // Nota: en GoTrue/Supabase, si el usuario ya existe y no está confirmado,
                // puede responder 200 con identities vacías y volver a enviar confirmación.
                // Lo tratamos como flujo de confirmación, pero evitamos acciones extra (ej. EmailJS).
                const identities = payload && payload.user && Array.isArray(payload.user.identities) ? payload.user.identities : null;
                const userAlreadyExisted = identities && identities.length === 0;

                // Con confirmación de email activada, normalmente NO hay sesión inmediata.
                return {
                    success: true,
                    user: payload && payload.user ? payload.user : null,
                    needsEmailConfirmation: true,
                    userAlreadyExisted: !!userAlreadyExisted,
                    message: userAlreadyExisted
                        ? 'Ya existe una cuenta con este correo. Si aún no la confirmaste, revisa tu correo (o spam) para confirmar.'
                        : 'Registro recibido. Revisa tu correo para confirmar tu cuenta.'
                };
            } catch (e) {
                return { success: false, message: 'Error de red al registrar.' };
            }
        },
        async login(credentials) {
            try {
                const email = String(credentials.usernameOrEmail || '').trim();
                const password = String(credentials.password || '');
                if (!email || !password) return { success: false, message: 'Correo y contraseña son obligatorios.' };

                const res = await fetch(SUPABASE_URL + '/auth/v1/token?grant_type=password', {
                    method: 'POST',
                    headers: {
                        apikey: SUPABASE_ANON_KEY,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email: email, password: password }),
                });

                const payload = await res.json().catch(() => null);
                if (!res.ok) {
                    const raw = payload && payload.error_description ? String(payload.error_description) : '';
                    const msg = raw || 'Usuario o contraseña incorrectos.';
                    return { success: false, message: normalizeAuthErrorMessage(msg) };
                }

                const accessToken = payload && payload.access_token ? payload.access_token : '';
                const refreshToken = payload && payload.refresh_token ? payload.refresh_token : '';
                if (!accessToken) return { success: false, message: 'No fue posible iniciar sesión.' };

                const userRes = await fetch(SUPABASE_URL + '/auth/v1/user', {
                    headers: {
                        apikey: SUPABASE_ANON_KEY,
                        Authorization: 'Bearer ' + accessToken,
                    },
                });
                const userPayload = await userRes.json().catch(() => null);
                const user = userPayload && userPayload.id ? userPayload : null;
                if (!user) return { success: false, message: 'No fue posible obtener el usuario.' };

                const profile = await this.ensureProfile({
                    accessToken: accessToken,
                    user: user,
                    defaults: {
                        username: (user.user_metadata && user.user_metadata.username) || email.split('@')[0],
                        nombre: (user.user_metadata && user.user_metadata.nombre) || '',
                        apellido: (user.user_metadata && user.user_metadata.apellido) || '',
                        role: 'Usuario',
                    },
                });

                this.setSession({
                    userId: user.id,
                    email: user.email,
                    username: (profile && profile.username) || (user.user_metadata && user.user_metadata.username) || email.split('@')[0],
                    nombre: (profile && profile.nombre) || (user.user_metadata && user.user_metadata.nombre) || '',
                    apellido: (profile && profile.apellido) || (user.user_metadata && user.user_metadata.apellido) || '',
                    role: (profile && profile.role) || 'Usuario',
                    accessToken: accessToken,
                    refreshToken: refreshToken,
                });

                try {
                    const draft = ItineraryService.loadDraft();
                    if (draft && Array.isArray(draft.items) && draft.items.length) {
                        ItineraryService.saveToSupabase();
                    }
                } catch (e) {
                }

                return { success: true, user: user };
            } catch (e) {
                return { success: false, message: 'Error de red al iniciar sesión.' };
            }
        },
        async loginSeedFallback(credentials) {
            const result = await this.login(credentials);
            if (result && result.success) return result;

            try {
                const usernameOrEmail = String(credentials && credentials.usernameOrEmail ? credentials.usernameOrEmail : '').trim();
                const password = String(credentials && credentials.password ? credentials.password : '');
                if (!usernameOrEmail || !password) return result;

                const token = normalizeToken(usernameOrEmail);
                let users = LocalDB.getUsers();
                if (!Array.isArray(users) || users.length === 0) {
                    try { LocalDB.ensureSeedData(); } catch (e) {}
                    users = LocalDB.getUsers();
                }
                if (!Array.isArray(users) || users.length === 0) {
                    users = Array.isArray(SeedData.users) ? SeedData.users : [];
                }
                const user = Array.isArray(users)
                    ? users.find((u) => normalizeToken(u.email) === token || normalizeToken(u.username) === token)
                    : null;

                if (!user) return result;
                if (String(user.password || '') !== password) {
                    return { success: false, message: 'Usuario o contraseña incorrectos.' };
                }

                this.setSession({
                    userId: user.id,
                    email: user.email,
                    username: user.username,
                    nombre: user.nombre,
                    apellido: user.apellido,
                    role: user.role || 'Usuario',
                    accessToken: null,
                    refreshToken: null,
                });

                return { success: true, user: user, seedFallback: true };
            } catch (e) {
                return result;
            }
        },
        setSession(sessionLike) {
            const session = {
                userId: sessionLike.userId,
                username: sessionLike.username,
                nombre: sessionLike.nombre,
                apellido: sessionLike.apellido,
                email: sessionLike.email,
                role: sessionLike.role || 'Usuario',
                accessToken: sessionLike.accessToken || null,
                refreshToken: sessionLike.refreshToken || null,
                loggedInAt: new Date().toISOString(),
            };
            writeStore(STORAGE_KEYS.session, session);
            this.updateUI();
        },
        getSession() {
            return readStore(STORAGE_KEYS.session, null);
        },
        isAuthenticated() {
            const s = this.getSession();
            return !!(s && s.accessToken);
        },
        async logout() {
            const session = this.getSession();
            localStorage.removeItem(STORAGE_KEYS.session);
            this.updateUI();

            // Best-effort: cerrar sesión en Supabase (no bloqueante si falla)
            if (session && session.accessToken) {
                try {
                    await fetch(SUPABASE_URL + '/auth/v1/logout', {
                        method: 'POST',
                        headers: {
                            apikey: SUPABASE_ANON_KEY,
                            Authorization: 'Bearer ' + session.accessToken,
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({}),
                    });
                } catch (e) {
                    // ignore
                }
            }
            return { success: true };
        },
        getEmailRedirectTo() {
            // Debe ser una URL permitida en Supabase -> Auth -> URL Configuration.
            // En file://, window.location.origin puede ser "null", así que usamos localhost como fallback.
            const origin = String(window.location.origin || '');
            const isFileOrigin = origin === 'null' || origin.startsWith('file');
            const base = isFileOrigin ? 'http://localhost:5500' : origin;
            return base + '/perfil.html';
        },
        async ensureProfile({ accessToken, user, defaults }) {
            try {
                const row = {
                    id: user.id,
                    username: defaults.username,
                    nombre: defaults.nombre,
                    apellido: defaults.apellido,
                    role: defaults.role,
                };

                const res = await fetch(SUPABASE_URL + '/rest/v1/perfiles', {
                    method: 'POST',
                    headers: {
                        apikey: SUPABASE_ANON_KEY,
                        Authorization: 'Bearer ' + accessToken,
                        'Content-Type': 'application/json',
                        Prefer: 'resolution=merge-duplicates,return=representation',
                    },
                    body: JSON.stringify(row),
                });

                const payload = await res.json().catch(() => null);
                if (!res.ok) return null;
                if (Array.isArray(payload) && payload[0]) return payload[0];
                return payload && payload.id ? payload : null;
            } catch (e) {
                return null;
            }
        },
        async requestPasswordReset(email) {
            try {
                const emailNorm = String(email || '').trim();
                if (!emailNorm) return { accepted: false, message: 'Ingresa un correo valido.' };

                const redirectTo = this.getEmailRedirectTo();
                const res = await fetch(SUPABASE_URL + '/auth/v1/recover', {
                    method: 'POST',
                    headers: {
                        apikey: SUPABASE_ANON_KEY,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email: emailNorm,
                        options: {
                            redirectTo: redirectTo,
                        },
                    }),
                });

                if (!res.ok) {
                    return { accepted: false, message: 'No fue posible enviar el correo de recuperación.' };
                }
                return { accepted: true, genericMessage: 'Si existe una cuenta, enviaremos instrucciones de recuperacion.' };
            } catch (e) {
                return { accepted: false, message: 'Error de red al solicitar recuperacion.' };
            }
        },
        findUserByEmail() {
            return null;
        },
        updatePasswordByEmail() {
            return false;
        },
        updateUI() {
            const loginBtn = document.querySelector('.btn-login');
            const session = this.getSession();
            if (loginBtn) {
                if (session) {
                    loginBtn.textContent = session.nombre || session.username;
                    loginBtn.href = 'mi-cuenta.html';
                } else {
                    loginBtn.textContent = 'Iniciar sesión';
                    loginBtn.href = 'perfil.html';
                }
            }

            const headerActions = document.querySelector('.navbar-actions');
            let logoutBtn = document.querySelector('.btn-logout');
            if (session && headerActions && !logoutBtn) {
                logoutBtn = document.createElement('a');
                logoutBtn.href = '#';
                logoutBtn.className = 'btn-logout';
                logoutBtn.textContent = 'Salir';
                headerActions.appendChild(logoutBtn);
            }
            if (!session && logoutBtn) {
                logoutBtn.remove();
            }

            bindLogoutButtons();
        },
    };

    window.AuthService = AuthService;
    window.LocalDB = LocalDB;
    window.SupabaseService = SupabaseService;

    function validateRegistration(data) {
        const errors = [];
        if (data.username.length < 4) errors.push('El usuario debe tener al menos 4 caracteres.');
        if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.push('Ingresa un correo valido.');
        if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(data.password)) {
            errors.push('La contraseña debe tener 8+ caracteres, una mayuscula y un numero.');
        }
        if (data.nombre.length < 2) errors.push('El nombre es obligatorio.');
        if (data.apellido.length < 2) errors.push('El apellido es obligatorio.');
        if (!data.acceptPrivacy || !data.acceptTerms) errors.push('Debes aceptar politicas y terminos.');
        return errors;
    }

    function initializeNavigation() {
        const navLinks = document.querySelectorAll('.nav-links a');

        const currentPath = (window.location.pathname || '').split('/').pop() || '';
        navLinks.forEach((link) => {
            const href = (link.getAttribute('href') || '').split('#')[0];
            if (!href) return;
            const normalizedHref = href.split('/').pop();
            if (normalizedHref && normalizedHref === currentPath) {
                link.classList.add('active');
            }
        });

        const header = document.querySelector('header.navbar');
        const navList = document.querySelector('.nav-links');
        if (header && navList && !header.querySelector('.nav-toggle')) {
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'nav-toggle';
            toggle.setAttribute('aria-label', 'Abrir menú');
            toggle.setAttribute('aria-expanded', 'false');

            toggle.innerHTML = '<span class="nav-toggle-bar"></span><span class="nav-toggle-bar"></span><span class="nav-toggle-bar"></span>';

            const actions = header.querySelector('.navbar-actions');
            if (actions) {
                header.insertBefore(toggle, actions);
            } else {
                header.appendChild(toggle);
            }

            const closeMenu = () => {
                header.classList.remove('nav-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.setAttribute('aria-label', 'Abrir menú');
            };

            toggle.addEventListener('click', function () {
                const isOpen = header.classList.toggle('nav-open');
                toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
            });

            window.addEventListener('resize', function () {
                if (window.innerWidth > 1024) closeMenu();
            });

            navLinks.forEach((link) => {
                link.addEventListener('click', function () {
                    if (header.classList.contains('nav-open')) closeMenu();
                });
            });

            document.addEventListener('keydown', function (e) {
                if (e.key !== 'Escape') return;
                if (header.classList.contains('nav-open')) {
                    closeMenu();
                }
            });
        }

        navLinks.forEach((link) => {
            link.addEventListener('click', function (e) {
                const href = this.getAttribute('href') || '';
                if (href.charAt(0) === '#') {
                    e.preventDefault();
                    const target = document.getElementById(href.substring(1));
                    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    function initializePasswordToggles() {
        const buttons = document.querySelectorAll('.toggle-password');
        buttons.forEach((btn) => {
            btn.addEventListener('click', function () {
                const input = this.parentElement.querySelector('input');
                if (!input) return;
                input.type = input.type === 'password' ? 'text' : 'password';
            });
        });
    }

    function initializeProfileTabs() {
        const profileTabBtns = document.querySelectorAll('.perfil-tab-btn');
        const profileTabContents = document.querySelectorAll('.perfil-tab-content');
        profileTabBtns.forEach((btn) => {
            btn.addEventListener('click', function () {
                const target = this.getAttribute('data-tab');
                profileTabBtns.forEach((b) => b.classList.remove('active'));
                profileTabContents.forEach((c) => c.classList.remove('active'));
                this.classList.add('active');
                const content = document.getElementById(target);
                if (content) content.classList.add('active');
            });
        });

        const modalTabBtns = document.querySelectorAll('.tab-btn');
        const modalTabContents = document.querySelectorAll('.tab-content');
        modalTabBtns.forEach((btn) => {
            btn.addEventListener('click', function () {
                const target = this.getAttribute('data-tab');
                modalTabBtns.forEach((b) => b.classList.remove('active'));
                modalTabContents.forEach((c) => c.classList.remove('active'));
                this.classList.add('active');
                const content = document.getElementById(target);
                if (content) content.classList.add('active');
            });
        });
    }

    function bindLogoutButtons() {
        const logoutButtons = document.querySelectorAll('#logoutBtn, .btn-logout');
        logoutButtons.forEach((btn) => {
            if (btn.dataset.bound === '1') return;
            btn.dataset.bound = '1';
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                AuthService.logout();
                showMessage('Sesión cerrada correctamente.', 'success');
                window.setTimeout(() => { window.location.href = 'index.html'; }, 500);
            });
        });
    }

    async function sendWelcomeEmail(userData) {
        // Credenciales oficiales EmailJS (Registro)
        const SERVICE_ID = 'service_8t635on';
        const TEMPLATE_ID = 'template_i3werag';
        const PUBLIC_KEY = 'GpOf2hkA6fXDN8t2p';

        try {
            const templateParams = {
                to_name: userData.nombre,
                to_email: userData.email,
                to_username: userData.username
            };
            
            if (typeof emailjs !== 'undefined') {
                await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, { publicKey: PUBLIC_KEY });
                console.log('Correo de bienvenida enviado exitosamente via EmailJS.');
            } else {
                console.warn('EmailJS no está definido. Asegúrate de incluir el script en el HTML.');
            }
        } catch (error) {
            console.error('Error al enviar el correo de EmailJS:', error);
        }
    }

    function initializeAuthForms() {
        const loginForms = document.querySelectorAll('form#loginForm');
        loginForms.forEach((form) => {
            if (form.dataset.bound === '1') return;
            form.dataset.bound = '1';
            form.addEventListener('submit', async function (e) {
                e.preventDefault();
                const userInput = form.querySelector('input[type="text"], input[type="email"]');
                const passInput = form.querySelector('input[type="password"]');
                const submitBtn = form.querySelector('.perfil-btn-submit, .btn-submit');
                const usernameOrEmail = userInput ? userInput.value.trim() : '';
                const password = passInput ? passInput.value : '';

                if (!usernameOrEmail || !password) {
                    showMessage('Completa usuario/correo y contraseña.', 'error');
                    return;
                }

                // Supabase password grant necesita EMAIL. (El placeholder dice usuario/correo, pero aquí validamos.)
                if (!/^\S+@\S+\.\S+$/.test(usernameOrEmail)) {
                    showMessage('Para iniciar sesión, usa tu correo electrónico.', 'error');
                    return;
                }

                if (submitBtn) {
                    submitBtn.disabled = true;
                }
                const result = await AuthService.login({ usernameOrEmail: usernameOrEmail, password: password });
                if (!result.success) {
                    showMessage(result.message, 'error');
                    if (submitBtn) submitBtn.disabled = false;
                    return;
                }
                showMessage('Sesion iniciada.', 'success');
                window.location.href = 'mi-cuenta.html';
            });
        });

        const registerForms = document.querySelectorAll('form#registerForm');
        registerForms.forEach((form) => {
            if (form.dataset.bound === '1') return;
            form.dataset.bound = '1';
            form.addEventListener('submit', async function (e) {
                e.preventDefault();
                const inputs = Array.from(form.querySelectorAll('input')).filter((i) => i.type !== 'checkbox');
                const checks = form.querySelectorAll('input[type="checkbox"]');
                if (inputs.length < 5) {
                    showMessage('Formulario de registro incompleto.', 'error');
                    return;
                }

                const payload = {
                    username: inputs[0].value.trim(),
                    email: inputs[1].value.trim(),
                    password: inputs[2].value,
                    nombre: inputs[3].value.trim(),
                    apellido: inputs[4].value.trim(),
                    acceptPrivacy: checks[0] ? checks[0].checked : false,
                    acceptTerms: checks[1] ? checks[1].checked : false,
                };

                // Throttle local: evita spam de registros (y correos) desde el mismo navegador.
                // Esto NO reemplaza rate limits de Supabase, pero corta el "exploit" más común.
                try {
                    const key = 'pc_signup_throttle_v1';
                    const raw = localStorage.getItem(key);
                    const map = raw ? JSON.parse(raw) : {};
                    const emailKey = String(payload.email || '').trim().toLowerCase();
                    const now = Date.now();
                    const last = map[emailKey] || 0;
                    if (emailKey && now - last < 60 * 1000) {
                        showMessage('Espera un minuto antes de intentar registrarte de nuevo.', 'error');
                        return;
                    }
                    map[emailKey] = now;
                    localStorage.setItem(key, JSON.stringify(map));
                } catch (err) {
                }

                const errors = validateRegistration(payload);
                if (errors.length > 0) {
                    showMessage(errors[0], 'error');
                    return;
                }

                const submitBtn = form.querySelector('.perfil-btn-submit, .btn-submit');
                if (submitBtn) submitBtn.disabled = true;

                const result = await AuthService.register(payload);
                if (!result.success) {
                    showMessage(result.message, 'error');
                    if (submitBtn) submitBtn.disabled = false;
                    return;
                }

                // Evita enviar EmailJS si en realidad el usuario ya existía (supabase puede reenviar confirmación).
                if (!result.userAlreadyExisted) {
                    await sendWelcomeEmail(payload);
                }

                if (result.needsEmailConfirmation) {
                    showMessage(result.message || 'Revisa tu correo para confirmar tu cuenta.', 'success');
                    if (submitBtn) submitBtn.disabled = false;
                    return;
                }

                showMessage('Registro completado. Ya puedes iniciar sesión.', 'success');
                window.location.href = 'perfil.html';
            });
        });
    }

    function initializePasswordRecovery() {
        const searchForm = document.getElementById('recuperarForm');
        const resetForm = document.getElementById('resetPasswordForm');
        const messageBox = document.getElementById('recuperarMensaje');
        const messageText = document.getElementById('recuperarMensajeTexto');
        const testCodeBtn = document.getElementById('showLocalRecoveryCode');
        if (!searchForm) return;

        let recoveryEmail = '';
        let localTestingCode = '';

        searchForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            const emailInput = document.getElementById('recuperarEmail');
            const email = emailInput ? emailInput.value.trim() : '';
            if (!email) {
                showMessage('Ingresa un correo valido.', 'error');
                return;
            }
            recoveryEmail = email;

            if (localStorage.getItem(STORAGE_KEYS.supabaseMode) === '1') {
                const result = await AuthService.requestPasswordReset(email);
                if (!result.accepted) {
                    showMessage(result.message || 'No fue posible enviar el correo de recuperacion.', 'error');
                    return;
                }
                if (resetForm) resetForm.style.display = 'none';
                if (messageBox && messageText) {
                    messageText.textContent = result.genericMessage;
                    messageBox.style.display = 'block';
                }
                if (testCodeBtn) testCodeBtn.style.display = 'none';
                return;
            }

            const result = RecoveryService.createResetRequest(email);
            localTestingCode = result.localCode || '';

            if (resetForm) resetForm.style.display = 'flex';
            if (messageBox && messageText) {
                messageText.textContent = result.genericMessage;
                messageBox.style.display = 'block';
            }
            if (testCodeBtn) {
                testCodeBtn.style.display = result.hasLocalCode ? 'inline-block' : 'none';
            }
        });

        if (testCodeBtn) {
            testCodeBtn.addEventListener('click', function () {
                if (!localTestingCode) {
                    showMessage('No hay codigo local disponible para este correo.', 'error');
                    return;
                }
                showMessage('Codigo local de prueba: ' + localTestingCode, 'info');
            });
        }

        if (resetForm) {
            resetForm.addEventListener('submit', function (e) {
                e.preventDefault();
                const codeInput = document.getElementById('codigoRecuperacion');
                const pass1 = document.getElementById('nuevaContrasena');
                const pass2 = document.getElementById('confirmarContrasena');
                const code = codeInput ? codeInput.value.trim() : '';
                const newPassword = pass1 ? pass1.value : '';
                const confirmPassword = pass2 ? pass2.value : '';
                if (!recoveryEmail) {
                    showMessage('Primero solicita el codigo de recuperacion.', 'error');
                    return;
                }
                if (!code) {
                    showMessage('Ingresa el codigo de recuperacion.', 'error');
                    return;
                }
                if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(newPassword)) {
                    showMessage('La nueva contraseña debe tener 8+ caracteres, una mayuscula y un numero.', 'error');
                    return;
                }
                if (newPassword !== confirmPassword) {
                    showMessage('Las contraseñas no coinciden.', 'error');
                    return;
                }
                const result = RecoveryService.consumeCode(recoveryEmail, code, newPassword);
                if (!result.success) {
                    showMessage(result.message, 'error');
                    return;
                }
                if (messageBox && messageText) {
                    messageText.textContent = 'Contrasena actualizada. Ya puedes iniciar sesion con tu nueva clave.';
                    messageBox.style.display = 'block';
                }
                resetForm.style.display = 'none';
                searchForm.style.display = 'none';
                if (testCodeBtn) testCodeBtn.style.display = 'none';
            });
        }
    }

    function renderCards(items, targetId, renderer, emptyId) {
        const container = document.getElementById(targetId);
        const empty = emptyId ? document.getElementById(emptyId) : null;
        if (!container) return;
        container.innerHTML = '';
        if (!items.length) {
            if (empty) empty.hidden = false;
            return;
        }
        if (empty) empty.hidden = true;
        items.forEach((item) => {
            const card = document.createElement('article');
            card.className = 'dynamic-card';
            card.innerHTML = renderer(item);
            container.appendChild(card);
        });
    }

    function toTitleCase(value) {
        return String(value || '')
            .replace(/[-_]/g, ' ')
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
    }

    function normalizeImagePath(value, fallback) {
        const raw = String(value || '').trim();
        if (!raw) return fallback;
        if (/^https?:\/\//i.test(raw) || /^data:/i.test(raw)) return raw;
        if (raw.startsWith('/')) return raw.slice(1);
        return raw;
    }

    function getInitials(text) {
        const parts = String(text || '').trim().split(/\s+/).filter(Boolean);
        if (!parts.length) return 'PC';
        return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
    }

    function getAttractionImage(item) {
        return normalizeImagePath(item.imagen, 'assets/banner/desc_barranquilla.png');
    }

    function getHotelImage(item) {
        return normalizeImagePath(item.imagen, 'assets/imgs/servicios_turisticos_img.jpg');
    }

    function initializeDescubreEvents() {
        const grid = document.getElementById('eventosTuristicosGrid');
        if (!grid) return;

        const filtersBox = document.getElementById('eventosFilters');
        const all = LocalDB.getEvents();
        const categories = ['Todos'].concat(Array.from(new Set(all.map((e) => e.categoria))));
        let activeCategory = 'Todos';

        if (filtersBox) {
            filtersBox.innerHTML = '';
            categories.forEach((cat) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'filter-badge' + (cat === 'Todos' ? ' active' : '');
                button.textContent = cat;
                button.addEventListener('click', () => {
                    activeCategory = cat;
                    filtersBox.querySelectorAll('.filter-badge').forEach((b) => b.classList.remove('active'));
                    button.classList.add('active');
                    draw();
                });
                filtersBox.appendChild(button);
            });
        }

        function draw() {
            const rows = activeCategory === 'Todos' ? all : all.filter((e) => e.categoria === activeCategory);
            renderCards(
                rows,
                'eventosTuristicosGrid',
                (ev) =>
                    '<div class="dynamic-card-content">' +
                    '<p class="card-tag">' + ev.categoria + ' - ' + ev.fecha + ' ' + (ev.hora || '') + (ev.ubicacion ? ' - ' + ev.ubicacion : '') + '</p>' +
                    '<h3>' + ev.nombre + '</h3>' +
                    '<p class="card-highlight">' + (ev.lugar || 'Evento destacado') + '</p>' +
                    '<p>' + (ev.descripcion || '') + '</p>' +
                    '<a class="card-cta" href="agenda.html?categoria=' + encodeURIComponent(ev.categoria || '') + '">Ver en agenda</a>' +
                    '</div>',
                'eventosTuristicosEmpty'
            );
        }

        draw();
    }

    function initializeDescubreAttractions() {
        const grid = document.getElementById('atractivosGrid');
        if (!grid) return;

        const filtersBox = document.getElementById('attractionFilters');
        const all = LocalDB.getAttractions();
        const categories = ['Todos'].concat(Array.from(new Set(all.map((a) => a.categoria))));
        let activeCategory = 'Todos';

        if (filtersBox) {
            filtersBox.innerHTML = '';
            categories.forEach((cat) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'filter-badge' + (cat === 'Todos' ? ' active' : '');
                button.textContent = cat;
                button.addEventListener('click', () => {
                    activeCategory = cat;
                    filtersBox.querySelectorAll('.filter-badge').forEach((b) => b.classList.remove('active'));
                    button.classList.add('active');
                    draw();
                });
                filtersBox.appendChild(button);
            });
        }

        function draw() {
            const rows = activeCategory === 'Todos' ? all : all.filter((a) => a.categoria === activeCategory);
            renderCards(
                rows,
                'atractivosGrid',
                (a) =>
                    '<!-- Vincula la ubicacion del atractivo con el filtro de agenda -->' +
                    '<div class="dynamic-media"><img src="' + getAttractionImage(a) + '" alt="' + a.nombre + '"></div>' +
                    '<div class="dynamic-card-content">' +
                    '<p class="card-tag">' + a.categoria + ' - ' + a.ubicacion + '</p>' +
                    '<h3>' + a.nombre + '</h3>' +
                    '<p class="card-highlight">' + (a.gancho || 'Experiencia recomendada') + '</p>' +
                    '<p>' + a.descripcion + '</p>' +
                    '<div class="dynamic-card-actions">' +
                    '<a class="card-cta" href="agenda.html?ubicacion=' + encodeURIComponent(a.ubicacion || '') + '&atractivo=' + encodeURIComponent(a.nombre || '') + '">Ver plan sugerido</a>' +
                    '<button class="card-cta secondary" type="button" data-it-add="1" data-it-type="atractivo" data-it-id="' + String(a.id || a.nombre || '') + '" data-it-title="' + String(a.nombre || '') + '" data-it-meta="' + String((a.categoria || '') + (a.ubicacion ? ' - ' + a.ubicacion : '')) + '">Añadir al itinerario</button>' +
                    '</div>' +
                    '</div>',
                'atractivosEmpty'
            );
        }

        draw();
    }

    function initializeServicios() {
        const canales = LocalDB.getSupportChannels();
        renderCards(
            canales,
            'canalesAtencion',
            (c) =>
                '<div class="dynamic-card-content">' +
                '<div class="agency-head">' +
                '<div class="agency-logo-placeholder">' + getInitials(c.canal) + '</div>' +
                '<div>' +
                '<p class="card-tag">Canal de atención</p>' +
                '<h3>' + c.canal + '</h3>' +
                '</div>' +
                '</div>' +
                '<p><strong>Teléfono:</strong> ' + c.telefono + '</p>' +
                '<p><strong>Correo:</strong> ' + c.correo + '</p>' +
                '<p><strong>Horario:</strong> ' + c.horario + '</p>' +
                '</div>'
        );

        const agencies = LocalDB.getAgencies();
        renderCards(
            agencies,
            'agenciasGrid',
            (a) =>
                '<div class="dynamic-card-content">' +
                '<div class="agency-head">' +
                '<div class="agency-logo-placeholder">' + getInitials(a.nombre) + '</div>' +
                '<div>' +
                '<p class="card-tag">Agencia registrada</p>' +
                '<h3>' + a.nombre + '</h3>' +
                '</div>' +
                '</div>' +
                '<p class="card-highlight">' + (a.especialidad || 'Asesoría de viaje') + '</p>' +
                '<p><strong>Teléfono:</strong> ' + a.telefono + '</p>' +
                '<p><strong>Correo:</strong> ' + a.email + '</p>' +
                '<p><strong>Horario:</strong> ' + a.horario + '</p>' +
                '</div>'
        );

        const hotelForm = document.querySelector('.servicios-form');
        const zonaSelect = document.getElementById('zona');
        const tipoSelect = document.getElementById('tipo');
        const hotels = LocalDB.getHotels();
        function renderHotels(list) {
            renderCards(
                list,
                'hotelesResultados',
                (h) =>
                    '<div class="dynamic-media hotel-media"><img src="' + getHotelImage(h) + '" alt="' + h.nombre + '"></div>' +
                    '<div class="dynamic-card-content">' +
                    '<p class="card-tag">' + toTitleCase(h.zona) + ' - ' + toTitleCase(h.tipo) + '</p>' +
                    '<h3>' + h.nombre + '</h3>' +
                    '<p class="card-highlight">' + (h.destaque || 'Alojamiento recomendado') + '</p>' +
                    '<p><strong>Desde:</strong> ' + (h.precioDesde || '$0') + ' / noche</p>' +
                    '<p><strong>Puntuación:</strong> ' + (h.puntuacion || '4.5') + ' / 5</p>' +
                    '<p><strong>Dirección:</strong> ' + h.direccion + '</p>' +
                    '<button type="button" class="card-cta hotel-contact-cta" data-hotel="' + h.nombre + '" data-zona="' + h.zona + '" data-tipo="' + h.tipo + '">Solicitar disponibilidad</button>' +
                    '</div>',
                'hotelesEmpty'
            );
        }

        function applyHotelFilters() {
            const zona = zonaSelect ? zonaSelect.value : '';
            const tipo = tipoSelect ? tipoSelect.value : '';
            const filtered = hotels.filter((h) => (!zona || h.zona === zona) && (!tipo || h.tipo === tipo));
            renderHotels(filtered);
        }

        renderHotels(hotels);

        if (hotelForm) {
            hotelForm.addEventListener('submit', function (e) {
                e.preventDefault();
                applyHotelFilters();
            });
        }

        if (zonaSelect) zonaSelect.addEventListener('change', applyHotelFilters);
        if (tipoSelect) tipoSelect.addEventListener('change', applyHotelFilters);

        const hotelesResultados = document.getElementById('hotelesResultados');
        if (hotelesResultados && hotelesResultados.dataset.bound !== '1') {
            hotelesResultados.dataset.bound = '1';
            hotelesResultados.addEventListener('click', function (e) {
                const trigger = e.target.closest('.hotel-contact-cta');
                if (!trigger) return;

                const contactoSection = document.getElementById('contactoForm');
                const temaInput = document.getElementById('contacto-tema');
                const mensajeInput = document.getElementById('contacto-mensaje');
                if (!contactoSection || !mensajeInput) return;

                const sessionData = AuthService.getSession();
                const displayName = sessionData ? ((sessionData.nombre || '') + (sessionData.apellido ? ' ' + sessionData.apellido : '')).trim() : '';
                const intro = displayName ? ('Hola, soy ' + displayName + '.') : 'Hola,';
                const hotelName = trigger.getAttribute('data-hotel') || 'este hotel';
                const hotelZona = toTitleCase(trigger.getAttribute('data-zona') || '');
                const hotelTipo = toTitleCase(trigger.getAttribute('data-tipo') || '');

                if (temaInput) temaInput.value = 'hotel';
                mensajeInput.value = intro + ' Me interesa una cotizacion para ' + hotelName + ' (' + hotelZona + ', ' + hotelTipo + ').';

                contactoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                mensajeInput.focus();
                showMessage('Te llevamos al formulario con mensaje sugerido.', 'info');
            });
        }

        const contactoForm = document.getElementById('contactoForm');

        if (contactoForm) {
            const session = AuthService.getSession();
            const nombreInput = document.getElementById('contacto-nombre');
            const emailInput = document.getElementById('contacto-email');
            const telefonoInput = document.getElementById('contacto-telefono');

            if (session) {
                if (nombreInput) {
                    nombreInput.value = (session.nombre || '') + (session.apellido ? ' ' + session.apellido : '');
                    nombreInput.readOnly = true;
                    nombreInput.classList.add('field-locked');
                }
                if (emailInput) {
                    emailInput.value = session.email || '';
                    emailInput.readOnly = true;
                    emailInput.classList.add('field-locked');
                }

                if (telefonoInput) {
                    const lastForUser = LocalDB.getContactRequests().find((r) => normalizeToken(r.email) === normalizeToken(session.email));
                    if (lastForUser && lastForUser.telefono) {
                        telefonoInput.value = lastForUser.telefono;
                    }
                }
            }

            contactoForm.addEventListener('submit', function (e) {
                e.preventDefault();
                const sessionData = AuthService.getSession();
                const payload = {
                    id: Date.now(),
                    nombre: sessionData
                        ? ((sessionData.nombre || '') + (sessionData.apellido ? ' ' + sessionData.apellido : '')).trim()
                        : (((document.getElementById('contacto-nombre') || {}).value || '').trim()),
                    email: sessionData
                        ? (sessionData.email || '').trim()
                        : (((document.getElementById('contacto-email') || {}).value || '').trim()),
                    telefono: ((document.getElementById('contacto-telefono') || {}).value || '').trim(),
                    tema: ((document.getElementById('contacto-tema') || {}).value || '').trim(),
                    mensaje: ((document.getElementById('contacto-mensaje') || {}).value || '').trim(),
                    fecha: new Date().toLocaleString('es-CO'),
                    userId: sessionData ? sessionData.userId : null,
                };

                if (!payload.nombre || !payload.email || !payload.telefono || !payload.tema || !payload.mensaje) {
                    showMessage('Completa todos los campos del formulario de contacto.', 'error');
                    return;
                }

                LocalDB.saveContactRequest(payload);
                showMessage('Formulario enviado. Solicitud guardada localmente.', 'success');
                contactoForm.reset();

                if (sessionData) {
                    if (nombreInput) nombreInput.value = (sessionData.nombre || '') + (sessionData.apellido ? ' ' + sessionData.apellido : '');
                    if (emailInput) emailInput.value = sessionData.email || '';
                }
            });
        }
    }

    function initializeAgenda() {
        const calendarGrid = document.getElementById('calendar-grid');
        if (!calendarGrid) return;

        const monthNames = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];
        const allEvents = LocalDB.getEvents();
        const params = new URLSearchParams(window.location.search);
        const monthYearEl = document.querySelector('.current-month-year');
        const dateFilter = document.getElementById('eventDateFilter');
        const searchInput = document.querySelector('.filter-search');
        const locationInput = document.getElementById('eventLocationFilter');
        const filterButtons = document.querySelectorAll('.filter-badge');
        const btnPrev = document.getElementById('btn-prev-month');
        const btnNext = document.getElementById('btn-next-month');
        const btnToday = document.querySelector('.btn-today');
        const modeMonthBtn = document.getElementById('modeMonthBtn');
        const modeWeekBtn = document.getElementById('modeWeekBtn');
        const modeDayBtn = document.getElementById('modeDayBtn');
        const modeYearBtn = document.getElementById('modeYearBtn');
        const monthView = document.getElementById('calendarMonthView');
        const weekView = document.getElementById('calendarWeekView');
        const dayView = document.getElementById('calendarDayView');
        const yearView = document.getElementById('calendarYearView');
        const yearGrid = document.getElementById('yearGrid');
        const weekTimeline = document.getElementById('calendarWeekTimeline');
        const dayTimeline = document.getElementById('calendarDayTimeline');
        const selectedDateLabel = document.getElementById('selectedDateLabel');
        const eventCountBadge = document.getElementById('eventCountBadge');

        const state = {
            viewDate: new Date(),
            category: 'Todos',
            search: '',
            exactDate: '',
            location: params.get('ubicacion') || '',
            attraction: params.get('atractivo') || '',
            mode: 'month',
        };

        const pad2 = (n) => String(n).padStart(2, '0');

        const parseTimeToMinutes = (raw) => {
            const t = String(raw || '').trim();
            const m = t.match(/^(\d{1,2})\s*:\s*(\d{2})/);
            if (!m) return 9 * 60;
            const hh = Number(m[1]);
            const mm = Number(m[2]);
            if (!Number.isFinite(hh) || !Number.isFinite(mm)) return 9 * 60;
            return Math.max(0, Math.min(23 * 60 + 59, hh * 60 + mm));
        };

        const startOfWeekMonday = (dateObj) => {
            const d = new Date(dateObj);
            d.setHours(0, 0, 0, 0);
            const day = d.getDay();
            const mondayOffset = day === 0 ? -6 : (1 - day);
            d.setDate(d.getDate() + mondayOffset);
            return d;
        };

        const addDays = (dateObj, days) => {
            const d = new Date(dateObj);
            d.setDate(d.getDate() + days);
            return d;
        };

        const isoDate = (dateObj) => {
            const y = dateObj.getFullYear();
            const m = pad2(dateObj.getMonth() + 1);
            const d = pad2(dateObj.getDate());
            return y + '-' + m + '-' + d;
        };

        const humanShort = (dateObj) => dateObj.toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' });

        if (locationInput && state.location) {
            locationInput.value = state.location;
        }

        function dateInRange(dateStr, startStr, endStr) {
            const s = String(startStr || '').trim();
            const e = String(endStr || '').trim();
            if (!dateStr || !s) return false;
            // Comparación lexicográfica YYYY-MM-DD funciona
            const start = s;
            const end = e || s;
            return dateStr >= start && dateStr <= end;
        }

        function eventsOnDate(dateStr) {
            return allEvents.filter((ev) => dateInRange(dateStr, getEventStartDate(ev), getEventEndDate(ev)));
        }

        function applyFilters() {
            const query = normalizeToken(state.search);
            const locationQuery = normalizeToken(state.location);
            return allEvents.filter((ev) => {
                const categoryOk = state.category === 'Todos' || normalizeToken(ev.categoria) === normalizeToken(state.category);
                const dateOk = !state.exactDate || dateInRange(state.exactDate, getEventStartDate(ev), getEventEndDate(ev));
                const searchOk = !query || normalizeToken(ev.nombre + ' ' + ev.descripcion + ' ' + ev.lugar).includes(query);
                const locationOk = !locationQuery || (ev.ubicacion && normalizeToken(ev.ubicacion).includes(locationQuery));
                return categoryOk && dateOk && searchOk && locationOk;
            });
        }

        function humanDate(dateStr) {
            if (!dateStr) return '';
            const date = new Date(dateStr + 'T00:00:00');
            if (Number.isNaN(date.getTime())) return dateStr;
            return date.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        }

        function renderEventList() {
            const filtered = applyFilters();

            if (selectedDateLabel) {
                selectedDateLabel.textContent = state.exactDate
                    ? 'Eventos para ' + humanDate(state.exactDate)
                    : 'Eventos del mes y filtros activos';
                if (state.location) {
                    selectedDateLabel.textContent += ' - ' + state.location;
                }
            }
            if (eventCountBadge) {
                eventCountBadge.textContent = filtered.length + (filtered.length === 1 ? ' resultado' : ' resultados');
            }

            renderCards(
                filtered,
                'eventosList',
                (ev) =>
                    '<div class="dynamic-card-content">' +
                    '<p class="card-tag">' + ev.categoria + ' - ' + ev.fecha + ' ' + ev.hora + (ev.ubicacion ? ' - ' + ev.ubicacion : '') + '</p>' +
                    '<h3>' + ev.nombre + '</h3>' +
                    '<p class="card-highlight">' + ev.lugar + '</p>' +
                    '<p>' + ev.descripcion + '</p>' +
                    '<div class="dynamic-card-actions">' +
                    '<button class="card-cta secondary" type="button" data-it-add="1" data-it-type="evento" data-it-id="' + String(ev.id || ev.nombre || '') + '" data-it-title="' + String(ev.nombre || '') + '" data-it-meta="' + String((ev.fecha || '') + (ev.ubicacion ? ' - ' + ev.ubicacion : '')) + '">Añadir al itinerario</button>' +
                    '</div>' +
                    '</div>',
                'eventosEmpty'
            );
        }

        function renderYearView() {
            if (!yearGrid || !monthYearEl) return;
            const year = state.viewDate.getFullYear();
            monthYearEl.textContent = String(year);
            yearGrid.innerHTML = '';

            for (let month = 0; month < 12; month += 1) {
                const monthStart = new Date(year, month, 1);
                const monthEnd = new Date(year, month + 1, 0);
                const eventCount = allEvents.filter((ev) => {
                    const date = new Date(ev.fecha + 'T00:00:00');
                    return date >= monthStart && date <= monthEnd;
                }).length;

                const card = document.createElement('button');
                card.type = 'button';
                card.className = 'year-month-card';
                card.innerHTML = '<span class="year-month-name">' + monthNames[month] + '</span>' +
                    '<span class="year-month-meta">' + eventCount + (eventCount === 1 ? ' evento' : ' eventos') + '</span>';
                card.addEventListener('click', function () {
                    state.viewDate.setMonth(month);
                    setMode('month');
                    renderCalendar();
                    renderEventList();
                });
                yearGrid.appendChild(card);
            }
        }

        function formatDate(year, month, day) {
            const mm = String(month + 1).padStart(2, '0');
            const dd = String(day).padStart(2, '0');
            return year + '-' + mm + '-' + dd;
        }

        function dayEventHint(events) {
            if (!events || events.length === 0) return '';
            if (events.length > 1) return events.length + ' ev';
            const cat = String(events[0].categoria || '').slice(0, 4);
            return cat ? cat + '.' : '1 ev';
        }

        function buildTimelineShell(daysCount) {
            const grid = document.createElement('div');
            grid.className = 'pc-cal-grid' + (daysCount === 1 ? ' pc-cal-day' : '');

            const header = document.createElement('div');
            header.className = 'pc-cal-header';
            header.innerHTML = '<div class="pc-cal-gutter-head"></div>';
            for (let i = 0; i < daysCount; i += 1) {
                const head = document.createElement('div');
                head.className = 'pc-cal-day-head';
                head.dataset.pcDayHead = String(i);
                header.appendChild(head);
            }
            grid.appendChild(header);

            const gutter = document.createElement('div');
            gutter.className = 'pc-cal-gutter';
            const hours = document.createElement('div');
            hours.className = 'pc-cal-hours';
            for (let h = 6; h <= 21; h += 1) {
                const lab = document.createElement('div');
                lab.className = 'pc-cal-hour-label';
                lab.textContent = pad2(h) + ':00';
                hours.appendChild(lab);
            }
            gutter.appendChild(hours);
            grid.appendChild(gutter);

            for (let i = 0; i < daysCount; i += 1) {
                const col = document.createElement('div');
                col.className = 'pc-cal-col';
                const inner = document.createElement('div');
                inner.className = 'pc-cal-col-grid';
                for (let h = 0; h <= 16; h += 1) {
                    const line = document.createElement('div');
                    line.className = 'pc-cal-hour-line';
                    line.style.top = (h * 48) + 'px';
                    inner.appendChild(line);
                }
                col.appendChild(inner);
                grid.appendChild(col);
            }

            return grid;
        }

        function placeEventsOnTimeline(rootEl, days, eventsByIsoDate) {
            if (!rootEl) return;
            const cols = rootEl.querySelectorAll('.pc-cal-col-grid');
            days.forEach((dayObj, idx) => {
                const iso = isoDate(dayObj);
                const rows = eventsByIsoDate.get(iso) || [];
                const col = cols[idx];
                if (!col) return;

                rows.forEach((ev) => {
                    const startMin = parseTimeToMinutes(ev.hora);
                    const endMin = Math.min(22 * 60, startMin + 60);
                    const base = 6 * 60;
                    const topMin = Math.max(0, startMin - base);
                    const durMin = Math.max(20, endMin - Math.max(startMin, base));
                    const topPx = (topMin / 60) * 48;
                    const heightPx = (durMin / 60) * 48;

                    const block = document.createElement('button');
                    block.type = 'button';
                    block.className = 'pc-cal-event';
                    block.style.top = topPx + 'px';
                    block.style.height = heightPx + 'px';
                    block.innerHTML =
                        '<div class="pc-cal-event-title">' + (ev.nombre || 'Evento') + '</div>' +
                        '<div class="pc-cal-event-meta">' + (ev.hora ? (ev.hora + ' · ') : '') + (ev.lugar || ev.ubicacion || '') + '</div>';
                    block.addEventListener('click', function () {
                        state.exactDate = iso;
                        if (dateFilter) dateFilter.value = iso;
                        renderEventList();
                        showMessage('Evento seleccionado: ' + (ev.nombre || 'Evento'), 'info');
                    });
                    col.appendChild(block);
                });
            });
        }

        function renderWeekView() {
            if (!weekTimeline || !monthYearEl) return;
            const start = startOfWeekMonday(state.viewDate);
            const days = new Array(7).fill(null).map((_, i) => addDays(start, i));
            const label = days[0].toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
                + ' - ' + days[6].toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
            monthYearEl.textContent = label;

            const eventsBy = new Map();
            allEvents.forEach((ev) => {
                const key = String(ev.fecha || '').trim();
                if (!key) return;
                if (!eventsBy.has(key)) eventsBy.set(key, []);
                eventsBy.get(key).push(ev);
            });

            weekTimeline.innerHTML = '';
            const shell = buildTimelineShell(7);
            const heads = shell.querySelectorAll('.pc-cal-day-head');
            heads.forEach((h, idx) => {
                const d = days[idx];
                h.textContent = humanShort(d);
                h.innerHTML = humanShort(d) + '<span>' + (eventsBy.get(isoDate(d)) || []).length + ' eventos</span>';
            });
            weekTimeline.appendChild(shell);
            placeEventsOnTimeline(shell, days, eventsBy);
        }

        function renderDayView() {
            if (!dayTimeline || !monthYearEl) return;
            const base = state.exactDate ? new Date(state.exactDate + 'T00:00:00') : new Date(state.viewDate);
            if (Number.isNaN(base.getTime())) return;
            const iso = isoDate(base);
            monthYearEl.textContent = base.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();

            const eventsBy = new Map();
            eventsBy.set(iso, allEvents.filter((ev) => ev.fecha === iso));

            dayTimeline.innerHTML = '';
            const shell = buildTimelineShell(1);
            const head = shell.querySelector('.pc-cal-day-head');
            if (head) head.innerHTML = base.toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' })
                + '<span>' + (eventsBy.get(iso) || []).length + ' eventos</span>';
            dayTimeline.appendChild(shell);
            placeEventsOnTimeline(shell, [base], eventsBy);
        }

        function renderCalendar() {
            const year = state.viewDate.getFullYear();
            const month = state.viewDate.getMonth();
            const firstDay = new Date(year, month, 1).getDay();
            const startDay = firstDay === 0 ? 6 : firstDay - 1;
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const daysInPrevMonth = new Date(year, month, 0).getDate();
            calendarGrid.innerHTML = '';
            if (monthYearEl) monthYearEl.textContent = monthNames[month] + ' ' + year;

            for (let i = startDay - 1; i >= 0; i -= 1) {
                const cell = document.createElement('div');
                cell.className = 'calendar-day empty';
                cell.textContent = String(daysInPrevMonth - i);
                calendarGrid.appendChild(cell);
            }

            for (let day = 1; day <= daysInMonth; day += 1) {
                const dateStr = formatDate(year, month, day);
                const cell = document.createElement('div');
                const dayEvents = eventsOnDate(dateStr);
                const hasEvent = dayEvents.length > 0;
                cell.className = 'calendar-day' + (hasEvent ? ' has-event' : '');
                const today = new Date();
                const todayStr = formatDate(today.getFullYear(), today.getMonth(), today.getDate());
                if (dateStr === todayStr) cell.classList.add('today');

                const dayNumber = document.createElement('span');
                dayNumber.className = 'day-number';
                dayNumber.textContent = String(day);
                cell.appendChild(dayNumber);

                if (hasEvent) {
                    const hint = document.createElement('span');
                    hint.className = 'day-event-hint';
                    hint.textContent = dayEventHint(dayEvents);
                    cell.appendChild(hint);
                }

                if (state.exactDate === dateStr) cell.classList.add('selected-day');
                cell.addEventListener('click', function () {
                    state.exactDate = dateStr;
                    if (dateFilter) dateFilter.value = dateStr;
                    renderCalendar();
                    renderEventList();
                });
                calendarGrid.appendChild(cell);
            }

            const missing = 42 - calendarGrid.children.length;
            for (let k = 1; k <= missing; k += 1) {
                const cell = document.createElement('div');
                cell.className = 'calendar-day empty';
                cell.textContent = String(k);
                calendarGrid.appendChild(cell);
            }
        }

        function setMode(mode) {
            state.mode = mode;
            const isMonth = mode === 'month';
            const isWeek = mode === 'week';
            const isDay = mode === 'day';
            const isYear = mode === 'year';

            if (monthView) monthView.hidden = !isMonth;
            if (weekView) weekView.hidden = !isWeek;
            if (dayView) dayView.hidden = !isDay;
            if (yearView) yearView.hidden = !isYear;

            if (modeMonthBtn) modeMonthBtn.classList.toggle('active', isMonth);
            if (modeWeekBtn) modeWeekBtn.classList.toggle('active', isWeek);
            if (modeDayBtn) modeDayBtn.classList.toggle('active', isDay);
            if (modeYearBtn) modeYearBtn.classList.toggle('active', isYear);

            if (isMonth) renderCalendar();
            if (isWeek) renderWeekView();
            if (isDay) renderDayView();
            if (isYear) renderYearView();
        }

        filterButtons.forEach((btn) => {
            btn.addEventListener('click', function () {
                filterButtons.forEach((b) => b.classList.remove('active'));
                this.classList.add('active');
                state.category = this.textContent.trim();
                renderEventList();
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', function () {
                state.search = this.value.trim();
                renderEventList();
            });
        }

        if (locationInput) {
            locationInput.addEventListener('input', function () {
                state.location = this.value.trim();
                renderEventList();
            });
        }

        if (dateFilter) {
            dateFilter.addEventListener('change', function () {
                state.exactDate = this.value;
                if (this.value) {
                    const selected = new Date(this.value + 'T00:00:00');
                    if (!Number.isNaN(selected.getTime())) {
                        state.viewDate = selected;
                    }
                }
                renderCalendar();
                renderEventList();
            });
        }

        if (btnPrev) {
            btnPrev.addEventListener('click', function () {
                if (state.mode === 'year') state.viewDate.setFullYear(state.viewDate.getFullYear() - 1);
                else if (state.mode === 'month') state.viewDate.setMonth(state.viewDate.getMonth() - 1);
                else if (state.mode === 'week') state.viewDate = addDays(state.viewDate, -7);
                else if (state.mode === 'day') state.viewDate = addDays(state.viewDate, -1);
                setMode(state.mode);
            });
        }
        if (btnNext) {
            btnNext.addEventListener('click', function () {
                if (state.mode === 'year') state.viewDate.setFullYear(state.viewDate.getFullYear() + 1);
                else if (state.mode === 'month') state.viewDate.setMonth(state.viewDate.getMonth() + 1);
                else if (state.mode === 'week') state.viewDate = addDays(state.viewDate, 7);
                else if (state.mode === 'day') state.viewDate = addDays(state.viewDate, 1);
                setMode(state.mode);
            });
        }
        if (btnToday) {
            btnToday.addEventListener('click', function () {
                state.viewDate = new Date();
                state.exactDate = '';
                if (dateFilter) dateFilter.value = '';
                setMode('month');
                renderEventList();
            });
        }

        if (modeMonthBtn) {
            modeMonthBtn.addEventListener('click', function () {
                setMode('month');
            });
        }
        if (modeWeekBtn) {
            modeWeekBtn.addEventListener('click', function () {
                setMode('week');
            });
        }
        if (modeDayBtn) {
            modeDayBtn.addEventListener('click', function () {
                setMode('day');
            });
        }
        if (modeYearBtn) {
            modeYearBtn.addEventListener('click', function () {
                setMode('year');
            });
        }

        setMode('month');
        renderEventList();

        if (state.attraction && state.location) {
            showMessage('Mostrando planes sugeridos para ' + state.attraction + ' en ' + state.location + '.', 'info');
        }
    }

    function initializeLandingSearch() {
        const searchBtn = document.querySelector('.search-btn');
        const queryInput = document.querySelector('.search-input');
        const selects = document.querySelectorAll('.search-select');
        if (!searchBtn) return;

        searchBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const params = new URLSearchParams();
            if (queryInput && queryInput.value.trim()) params.set('q', queryInput.value.trim());
            if (selects[0] && selects[0].value) params.set('ubicacion', selects[0].value);
            if (selects[1] && selects[1].value) params.set('categoria', selects[1].value);
            const query = params.toString();
            if (!query) {
                showMessage('Ingresa al menos un criterio para buscar.', 'error');
                return;
            }
            window.location.href = 'descubre.html?' + query;
        });
    }

    function initializeMiCuenta() {
        const welcomeName = document.getElementById('welcomeUserName');
        if (!welcomeName) return;
        const session = AuthService.getSession();
        if (!session) {
            window.location.href = 'perfil.html';
            return;
        }
        welcomeName.textContent = session.nombre || session.username;
        const userBtn = document.getElementById('userNameBtn');
        if (userBtn) userBtn.textContent = session.nombre || session.username;

        initializeItineraryUI();
    }

    function bindItineraryAddButtons() {
        const buttons = document.querySelectorAll('[data-it-add="1"]');
        buttons.forEach((btn) => {
            if (btn.dataset.bound === '1') return;
            btn.dataset.bound = '1';
            btn.addEventListener('click', function () {
                const type = this.getAttribute('data-it-type') || '';
                const refId = this.getAttribute('data-it-id') || '';
                const title = this.getAttribute('data-it-title') || '';
                const meta = this.getAttribute('data-it-meta') || '';
                const next = ItineraryService.addItem({ type, refId, title, meta });
                if (!type || !refId) {
                    showMessage('No se pudo agregar: falta tipo o id.', 'error');
                    return;
                }
                showMessage('Agregado al itinerario.', 'success');
                renderItineraryDraft(next);
            });
        });
    }

    function installItineraryAddDelegation() {
        if (document.documentElement.dataset.itDelegation === '1') return;
        document.documentElement.dataset.itDelegation = '1';
        document.addEventListener('click', function (e) {
            const btn = e.target && e.target.closest ? e.target.closest('[data-it-add="1"]') : null;
            if (!btn) return;
            e.preventDefault();

            const type = btn.getAttribute('data-it-type') || '';
            const refId = btn.getAttribute('data-it-id') || '';
            const title = btn.getAttribute('data-it-title') || '';
            const meta = btn.getAttribute('data-it-meta') || '';
            if (!type || !refId) {
                showMessage('No se pudo agregar: falta tipo o id.', 'error');
                return;
            }
            const next = ItineraryService.addItem({ type, refId, title, meta });
            showMessage('Agregado al itinerario.', 'success');
            renderItineraryDraft(next);
        });
    }

    function renderItineraryDraft(draft) {
        const itemsBox = document.getElementById('itineraryItems');
        const empty = document.getElementById('itineraryEmpty');
        const count = document.getElementById('itineraryCountBadge');
        const nameInput = document.getElementById('itineraryName');
        if (nameInput && !nameInput.value) nameInput.value = String(draft.name || '');
        if (count) count.textContent = String((draft.items || []).length);
        if (!itemsBox) return;

        itemsBox.innerHTML = '';
        const rows = Array.isArray(draft.items) ? draft.items : [];
        if (!rows.length) {
            if (empty) empty.hidden = false;
            return;
        }
        if (empty) empty.hidden = true;

        rows.forEach((x) => {
            const div = document.createElement('div');
            div.className = 'itinerary-item';
            const label = x.type === 'evento' ? 'Evento' : (x.type === 'atractivo' ? 'Atractivo' : 'Parada');
            div.innerHTML =
                '<div>' +
                '<p class="itinerary-item-title">' + (x.title || 'Elemento') + '</p>' +
                '<p class="itinerary-item-meta">' + label + (x.meta ? ' · ' + x.meta : '') + '</p>' +
                '</div>' +
                '<div class="itinerary-item-actions">' +
                '<button type="button" class="itinerary-btn" data-it-up="1" data-it-type="' + x.type + '" data-it-id="' + x.refId + '">Subir</button>' +
                '<button type="button" class="itinerary-btn" data-it-down="1" data-it-type="' + x.type + '" data-it-id="' + x.refId + '">Bajar</button>' +
                '<button type="button" class="itinerary-btn danger" data-it-remove="1" data-it-type="' + x.type + '" data-it-id="' + x.refId + '">Quitar</button>' +
                '</div>';
            itemsBox.appendChild(div);
        });

        itemsBox.querySelectorAll('[data-it-remove="1"]').forEach((btn) => {
            btn.addEventListener('click', function () {
                const type = this.getAttribute('data-it-type') || '';
                const refId = this.getAttribute('data-it-id') || '';
                const next = ItineraryService.removeItem(type, refId);
                renderItineraryDraft(next);
            });
        });

        itemsBox.querySelectorAll('[data-it-up="1"], [data-it-down="1"]').forEach((btn) => {
            btn.addEventListener('click', function () {
                const dir = this.hasAttribute('data-it-up') ? -1 : 1;
                const type = this.getAttribute('data-it-type') || '';
                const refId = this.getAttribute('data-it-id') || '';
                const draft = ItineraryService.loadDraft();
                const idx = (draft.items || []).findIndex((x) => x.type === type && x.refId === refId);
                if (idx < 0) return;
                const nextIdx = idx + dir;
                if (nextIdx < 0 || nextIdx >= draft.items.length) return;
                const copy = draft.items.slice();
                const tmp = copy[idx];
                copy[idx] = copy[nextIdx];
                copy[nextIdx] = tmp;
                draft.items = copy;
                const saved = ItineraryService.saveDraft(draft);
                renderItineraryDraft(saved);
            });
        });
    }

    function ensureItineraryDrawer() {
        const existing = document.getElementById('pc-itinerary-drawer');
        if (existing) return;

        const drawer = document.createElement('div');
        drawer.id = 'pc-itinerary-drawer';
        drawer.style.position = 'fixed';
        drawer.style.right = '16px';
        drawer.style.bottom = '80px';
        drawer.style.width = '340px';
        drawer.style.maxHeight = '70vh';
        drawer.style.overflow = 'auto';
        drawer.style.zIndex = '9998';
        drawer.style.borderRadius = '16px';
        drawer.style.border = '1px solid rgba(255,255,255,0.10)';
        drawer.style.background = 'rgba(10,38,71,0.92)';
        drawer.style.backdropFilter = 'blur(10px)';
        drawer.style.boxShadow = '0 18px 45px rgba(0,0,0,0.45)';
        drawer.style.padding = '12px';
        drawer.hidden = true;

        drawer.innerHTML =
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">' +
            '<strong style="font-family:Montserrat,sans-serif;font-size:12px;letter-spacing:0.6px;color:#fff;">ITINERARIO</strong>' +
            '<button type="button" id="pc-itinerary-close" style="border:1px solid rgba(255,255,255,0.15);background:transparent;color:#fff;border-radius:10px;padding:6px 10px;cursor:pointer;font-size:12px;">Cerrar</button>' +
            '</div>' +
            '<div id="pc-itinerary-mini"></div>' +
            '<div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;">' +
            '<a href="itinerario.html" id="pc-itinerary-open" style="display:inline-flex;align-items:center;justify-content:center;padding:10px 12px;border-radius:12px;background:linear-gradient(135deg,#00a8e8,#4fc3f7);color:#fff;text-decoration:none;font-family:Montserrat,sans-serif;font-weight:800;font-size:12px;letter-spacing:0.4px;">Abrir</a>' +
            '<button type="button" id="pc-itinerary-share" style="border:1px solid rgba(255,255,255,0.15);background:transparent;color:#fff;border-radius:12px;padding:10px 12px;cursor:pointer;font-family:Montserrat,sans-serif;font-weight:800;font-size:12px;letter-spacing:0.4px;">Compartir</button>' +
            '</div>';

        const fab = document.createElement('button');
        fab.id = 'pc-itinerary-fab';
        fab.type = 'button';
        fab.style.position = 'fixed';
        fab.style.right = '16px';
        fab.style.bottom = '20px';
        fab.style.zIndex = '9999';
        fab.style.border = 'none';
        fab.style.cursor = 'pointer';
        fab.style.borderRadius = '999px';
        fab.style.padding = '12px 14px';
        fab.style.fontFamily = 'Montserrat, sans-serif';
        fab.style.fontWeight = '900';
        fab.style.letterSpacing = '0.3px';
        fab.style.background = 'linear-gradient(135deg,#00a8e8,#4fc3f7)';
        fab.style.color = '#fff';
        fab.style.boxShadow = '0 14px 30px rgba(0,0,0,0.4)';
        fab.textContent = 'Itinerario';

        document.body.appendChild(drawer);
        document.body.appendChild(fab);

        const closeBtn = drawer.querySelector('#pc-itinerary-close');
        if (closeBtn) closeBtn.addEventListener('click', () => { drawer.hidden = true; });
        fab.addEventListener('click', () => {
            drawer.hidden = !drawer.hidden;
            if (!drawer.hidden) renderItineraryMini();
        });

        const shareBtn = drawer.querySelector('#pc-itinerary-share');
        if (shareBtn) {
            shareBtn.addEventListener('click', () => {
                const link = ItineraryService.getShareLink();
                try {
                    navigator.clipboard.writeText(link);
                    showMessage('Enlace copiado.', 'success');
                } catch (e) {
                    showMessage('Enlace: ' + link, 'info');
                }
            });
        }

        function renderItineraryMini() {
            const box = drawer.querySelector('#pc-itinerary-mini');
            if (!box) return;
            const draft = ItineraryService.loadDraft();
            const rows = Array.isArray(draft.items) ? draft.items : [];
            box.innerHTML = '';
            if (!rows.length) {
                box.innerHTML = '<p style="margin:0;color:rgba(255,255,255,0.75);font-size:12px;line-height:1.6;">Tu itinerario está vacío. Ve a Descubre/Agenda y pulsa “Añadir al itinerario”.</p>';
                return;
            }
            rows.slice(0, 5).forEach((x) => {
                const row = document.createElement('div');
                row.style.display = 'flex';
                row.style.alignItems = 'center';
                row.style.justifyContent = 'space-between';
                row.style.gap = '10px';
                row.style.padding = '8px 10px';
                row.style.border = '1px solid rgba(255,255,255,0.08)';
                row.style.borderRadius = '12px';
                row.style.marginBottom = '8px';
                row.innerHTML =
                    '<div style="min-width:0;">' +
                    '<div style="font-size:12px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (x.title || 'Elemento') + '</div>' +
                    '<div style="font-size:12px;color:rgba(255,255,255,0.7);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (x.meta || '') + '</div>' +
                    '</div>' +
                    '<button type="button" data-mini-remove="1" data-it-type="' + x.type + '" data-it-id="' + x.refId + '" style="border:1px solid rgba(180,35,24,0.45);background:rgba(180,35,24,0.18);color:#fff;border-radius:10px;padding:6px 10px;cursor:pointer;font-size:12px;">X</button>';
                box.appendChild(row);
            });
            box.querySelectorAll('[data-mini-remove="1"]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const type = btn.getAttribute('data-it-type') || '';
                    const refId = btn.getAttribute('data-it-id') || '';
                    const next = ItineraryService.removeItem(type, refId);
                    renderItineraryMini();
                    renderItineraryDraft(next);
                });
            });
        }

        window.addEventListener('storage', function (e) {
            if (!e || e.key !== STORAGE_KEYS.itineraryDraft) return;
            if (!drawer.hidden) renderItineraryMini();
        });
    }

    function initializeItineraryUI() {
        const panel = document.getElementById('itineraryPanel');
        const openCard = document.getElementById('openItineraryCard');
        const form = document.getElementById('itineraryForm');
        const nameInput = document.getElementById('itineraryName');
        const hint = document.getElementById('itineraryHint');
        const clearBtn = document.getElementById('itineraryClearBtn');
        const shareBtn = document.getElementById('itineraryShareBtn');
        const mapBtn = document.getElementById('itineraryMapBtn');

        if (!panel) {
            if (openCard && openCard.dataset.bound !== '1') {
                openCard.dataset.bound = '1';
                openCard.addEventListener('click', function (e) {
                    e.preventDefault();
                    window.location.href = 'itinerario.html';
                });
            }
            return;
        }

        const show = () => {
            panel.hidden = false;
            const draft = ItineraryService.loadDraft();
            renderItineraryDraft(draft);
            bindItineraryAddButtons();
        };

        if (openCard && openCard.dataset.bound !== '1') {
            openCard.dataset.bound = '1';
            openCard.addEventListener('click', function (e) {
                // Permite que el hash funcione pero evita salto brusco.
                e.preventDefault();
                show();
                panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }

        const imported = ItineraryService.importFromHash(window.location.hash || '');
        if (imported) {
            if (hint) hint.textContent = 'Itinerario cargado desde enlace. Puedes ajustarlo y guardarlo.';
            show();
        } else if ((window.location.hash || '').includes('itinerario')) {
            show();
        }

        if (form && form.dataset.bound !== '1') {
            form.dataset.bound = '1';
            form.addEventListener('submit', async function (e) {
                e.preventDefault();
                const draft = ItineraryService.loadDraft();
                draft.name = nameInput ? nameInput.value.trim() : draft.name;
                const savedDraft = ItineraryService.saveDraft(draft);
                renderItineraryDraft(savedDraft);

                const session = AuthService.getSession();
                if (!session || !session.accessToken) {
                    if (hint) hint.textContent = 'Guardamos tu itinerario en este dispositivo. Crea una cuenta o inicia sesión para poder conservarlo en cualquier dispositivo.';
                    showMessage('Crea una cuenta o inicia sesión para guardar tu itinerario.', 'info');
                    window.setTimeout(() => { window.location.href = 'perfil.html'; }, 900);
                    return;
                }

                if (hint) hint.textContent = 'Guardando en tu cuenta...';
                const res = await ItineraryService.saveToSupabase();
                if (!res.ok) {
                    if (hint) hint.textContent = res.message ? res.message : 'No fue posible guardar en Supabase.';
                    showMessage(res.message ? res.message : 'No fue posible guardar el itinerario.', 'error');
                    return;
                }
                if (hint) hint.textContent = 'Itinerario guardado en tu cuenta.';
                showMessage('Itinerario guardado.', 'success');
            });
        }

        if (clearBtn && clearBtn.dataset.bound !== '1') {
            clearBtn.dataset.bound = '1';
            clearBtn.addEventListener('click', function () {
                if (!window.confirm('¿Vaciar tu itinerario?')) return;
                ItineraryService.saveDraft({ name: nameInput ? nameInput.value : '', items: [] });
                renderItineraryDraft(ItineraryService.loadDraft());
                if (hint) hint.textContent = 'Itinerario vaciado.';
            });
        }

        if (shareBtn && shareBtn.dataset.bound !== '1') {
            shareBtn.dataset.bound = '1';
            shareBtn.addEventListener('click', function () {
                const link = ItineraryService.getShareLink();
                try {
                    navigator.clipboard.writeText(link);
                    showMessage('Enlace copiado.', 'success');
                } catch (e) {
                    showMessage('Enlace: ' + link, 'info');
                }
            });
        }

        if (mapBtn && mapBtn.dataset.bound !== '1') {
            mapBtn.dataset.bound = '1';
            mapBtn.addEventListener('click', function () {
                const url = ItineraryService.getMapLink();
                if (!url) {
                    showMessage('Agrega al menos una parada con ubicación para ver una ruta en el mapa.', 'info');
                    return;
                }
                window.open(url, '_blank', 'noopener,noreferrer');
            });
        }
    }

    function initializeFooterPlaceholders() {
        const links = document.querySelectorAll('a[href="#terminos"], a[href="#politicas"]');
        links.forEach((link) => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const t = this.getAttribute('href') === '#terminos' ? 'Terminos y condiciones' : 'Politica de privacidad';
                showMessage(t + ': pendiente de pagina legal dedicada.', 'info');
            });
        });
    }

    function initializeAgendaHeroParallax() {
        const hero = document.getElementById('agenda-hero');
        const parallaxImage = hero?.querySelector('.parallax-image');
        if (!hero || !parallaxImage) return;

        window.addEventListener('scroll', function () {
            const heroRect = hero.getBoundingClientRect();
            // Solo aplicar parallax mientras el hero esté cerca de la vista
            if (heroRect.bottom > 0) {
                const scrollY = window.scrollY;
                const yOffset = scrollY * 0.5;
                parallaxImage.style.transform = `translateY(${yOffset}px)`;
            }
        }, { passive: true });

    }

async function init() {
    LocalDB.ensureSeedData();
    const localSnapshot = LocalDB.exportSnapshot();
    const syncResult = await syncSupabaseToLocalDB();
    if (syncResult && syncResult.connected) {
        localStorage.setItem(STORAGE_KEYS.supabaseMode, '1');
    }
    if (syncResult && syncResult.loaded) {
        try {
            writeStore(STORAGE_KEYS.localBackup, localSnapshot);
            if (localStorage.getItem(STORAGE_KEYS.localBackupDownloaded) !== '1') {
                downloadJson('puerta-caribe-local-backup.json', localSnapshot);
                localStorage.setItem(STORAGE_KEYS.localBackupDownloaded, '1');
            }
        } catch (err) {
        }

        LocalDB.clearMockData();
    }
    initializeNavigation();
    initializeOverlayDismiss();
    initializePasswordToggles();
    initializeProfileTabs();
    initializeLandingSearch();
    initializeAuthForms();
    initializePasswordRecovery();
    initializeDescubreEvents();
    initializeDescubreAttractions();
    initializeServicios();
    initializeAgenda();
    initializeMiCuenta();
    initializeItineraryPage();
    initializeFooterPlaceholders();
    initializeAgendaHeroParallax();
    initializePerfilParallax();
    AuthService.updateUI();
    const path = (window.location.pathname || '').split('/').pop() || '';
    const isAdminSurface = path === 'admin-dashboard.html' || path === 'admin-login.html';
    if (!isAdminSurface) {
        installItineraryAddDelegation();
        bindItineraryAddButtons();
        ensureItineraryDrawer();
    }
}

document.addEventListener('DOMContentLoaded', function () {
    init();
});

})();
