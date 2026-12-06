import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const exists = (path) => existsSync(new URL(path, import.meta.url));

test('routing maps home and workshop pages', () => {
  const app = read('./App.tsx');
  const home = read('./pages/PesanCintaHomePage.tsx');
  const workshop = read('./pages/InnerCompassWorkshopPage.tsx');

  assert.match(app, /\/the-inner-compass-workshop/);
  assert.match(app, /<InnerCompassWorkshopPage \/>/);
  assert.match(app, /<PesanCintaHomePage \/>/);

  // The home page is composed from src/components/home and shares its section
  // components with the standalone /tentang, /tim, /misi and /kegiatan pages.
  const homeContent = read('./content/pesanCintaHome.ts');
  const hero = read('./components/home/HomeHero.tsx');
  const activities = read('./components/home/HomeActivities.tsx');
  const footer = read('./components/home/HomeFooter.tsx');
  const motion = read('./components/home/useHomeMotion.ts');

  assert.match(home, /homeLocales/);
  assert.match(home, /useHomeMotion/);
  assert.match(home, /<HomeHero[\s\S]*<HomeAbout[\s\S]*<HomeTeam[\s\S]*<HomeMissions[\s\S]*<HomeActivities[\s\S]*<HomeFooter/);
  assert.match(home, /export function PesanCintaSectionPage/);
  assert.match(hero, /id="utama"/);
  assert.match(homeContent, /href: '#kegiatan'/);
  assert.match(homeContent, /\/home\/g17-lg\.webp/);
  assert.match(activities, /activities\.upcoming\.cta\?\.href/);
  assert.match(footer, /\/home\/startupglobal\.png/);
  assert.doesNotMatch(home, /framer-motion/);

  // One smooth-scroll engine, switched off together with every pinned scene
  // when the visitor prefers reduced motion.
  assert.match(motion, /from 'lenis'/);
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(motion, /prefers-reduced-motion: no-preference/);
  assert.match(motion, /revertOnUpdate: true/);
  assert.doesNotMatch(motion, /locomotive/i);
  assert.match(activities, /IntersectionObserver/);

  for (const asset of [...homeContent.matchAll(/'(\/home\/[^']+-lg\.webp)'/g)].map((match) => match[1])) {
    assert.ok(exists(`../public${asset}`), `missing ${asset}`);
    assert.ok(exists(`../public${asset.replace('-lg.webp', '-sm.webp')}`), `missing small variant of ${asset}`);
  }

  // Hero stays first and ContactFooter last; the middle sections render from a
  // data-driven registry ordered/filtered by data.layout (formerly sectionLayout in innerCompass.json).
  assert.match(workshop, /<LanguageSwitcher[\s\S]*<MobileFloatingCta[\s\S]*<Hero[\s\S]*orderedSections\.map[\s\S]*<ContactFooter[\s\S]*content=\{content\.footer\}/);
  assert.match(workshop, /empathy: <EmpathySection content=\{content\.empathy\} \/>/);
  assert.match(workshop, /data\.layout\.filter/);
  assert.match(workshop, /fetchInnerCompassContent/);
  assert.match(workshop, /pillars: <WorkshopPillars content=\{content\.pillars\} \/>/);
  assert.match(workshop, /data\.layout/);
});

test('Tuhan, Kenapa Saya? recap page is routed and self-contained', () => {
  const app = read('./App.tsx');
  const page = read('./pages/TuhanKenapaSayaPage.tsx');
  const content = read('./content/tuhanKenapaSaya.ts');
  const motion = read('./components/tuhan/useTksMotion.ts');
  const entry = read('../tuhan-kenapa-saya/index.html');
  const vercel = JSON.parse(read('../vercel.json'));

  assert.match(app, /\/tuhan-kenapa-saya/);
  assert.match(app, /<TuhanKenapaSayaPage \/>/);
  assert.match(entry, /og:image" content="https:\/\/pesancinta\.my\/tuhan-kenapa-saya\/og\.jpg"/);
  assert.ok(vercel.rewrites.some((rule) => rule.source === '/tuhan-kenapa-saya'));

  // Bilingual copy, and the anchors the hero CTAs point at.
  assert.match(content, /export const tksLocales: readonly TksLocale\[\] = \['ms', 'id'\]/);
  assert.match(page, /tksContent\[locale\]/);
  assert.match(read('./components/tuhan/TksGallery.tsx'), /id="galeri"/);
  assert.match(read('./components/tuhan/TksNight.tsx'), /id="malam-itu"/);

  // Every photo the page references exists in both sizes.
  const photoIds = [...new Set(content.match(/tks-\d{3}/g))];
  assert.ok(photoIds.length >= 50);
  for (const id of photoIds) {
    assert.ok(exists(`../public/tuhan-kenapa-saya/${id}-lg.webp`), `${id}-lg.webp is missing`);
    assert.ok(exists(`../public/tuhan-kenapa-saya/${id}-sm.webp`), `${id}-sm.webp is missing`);
  }

  // One smooth-scroll engine (Lenis) driven by GSAP, switched off for reduced motion.
  assert.match(motion, /from 'lenis'/);
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(motion, /lenis\.on\('scroll', ScrollTrigger\.update\)/);
  assert.doesNotMatch(motion, /locomotive/i);
});

test('Disconnect to Reconnect recap page is routed and self-contained', () => {
  const app = read('./App.tsx');
  const page = read('./pages/DisconnectToReconnectPage.tsx');
  const content = read('./content/disconnectToReconnect.ts');
  const motion = read('./components/disconnect/useDtrMotion.ts');
  const entry = read('../disconnect-to-reconnect/index.html');
  const vercel = JSON.parse(read('../vercel.json'));

  assert.match(app, /\/disconnect-to-reconnect/);
  assert.match(app, /<DisconnectToReconnectPage \/>/);
  assert.match(entry, /og:image" content="https:\/\/pesancinta\.my\/disconnect-to-reconnect\/og\.jpg"/);
  assert.ok(vercel.rewrites.some((rule) => rule.source === '/disconnect-to-reconnect'));

  // Bilingual copy with the same shape, and the gallery anchor the hero CTA uses.
  assert.match(content, /export const dtrLocales: readonly DtrLocale\[\] = \['ms', 'id'\]/);
  assert.match(page, /dtrContent\[locale\]/);
  assert.match(read('./components/disconnect/DtrGallery.tsx'), /id="galeri"/);

  // One smooth-scroll engine (Lenis) driven by GSAP, switched off for reduced motion.
  assert.match(motion, /from 'lenis'/);
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(motion, /lenis\.on\('scroll', ScrollTrigger\.update\)/);
  assert.doesNotMatch(motion, /locomotive/i);
});

test('Pesan Cinta home content is bilingual and CMS-ready', () => {
  const home = read('./pages/PesanCintaHomePage.tsx');
  const homeContent = read('./content/pesanCintaHome.ts');

  assert.match(home, /pesan-cinta-home-locale/);
  assert.match(home, /localStorage\.getItem/);
  assert.match(home, /localStorage\.setItem/);
  assert.match(homeContent, /export type HomeLocale = 'id' \| 'ms'/);
  assert.match(homeContent, /export type HomeEvent/);
  assert.match(homeContent, /export type HomePageContent/);
  assert.match(homeContent, /homeLocales/);
  assert.match(homeContent, /\/the-inner-compass-workshop/);
  assert.match(homeContent, /The Inner Compass Escape Bali Batch 5/);
  assert.match(homeContent, /The Inner Compass Workshop Batch 6/);
  assert.doesNotMatch(homeContent, /Kota Kinabalu/);
});

test('both landing pages use the brighter shared ocean palette and workshop typography', () => {
  const main = read('./main.tsx');
  const styles = read('./styles.css');

  assert.match(styles, /--color-page: #1b5878/);
  assert.match(styles, /--color-page-deep: #0d3c59/);
  // The home page keeps its own stylesheet next to its components.
  const homeStyles = read('./components/home/home.css');
  assert.match(homeStyles, /\.pesan-cinta-page \{[\s\S]*font-family: var\(--font-sans\)/);
  assert.match(homeStyles, /\.pc-hero h1,[\s\S]*font-family: var\(--font-serif\)/);
  assert.match(homeStyles, /--pc-deep: var\(--color-page-deep/);
  assert.match(homeStyles, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(homeStyles, /\.is-offscreen \.pc-postcards-track \{\s*animation-play-state: paused/);
  assert.doesNotMatch(styles, /\.pc-hero/);
  assert.doesNotMatch(main, /fontsource-variable\/manrope/);
});

test('project documents Supabase CMS environment setup', () => {
  const envExample = read('../.env.example');
  const readme = read('../README.md');

  assert.match(envExample, /VITE_SUPABASE_URL=/);
  assert.match(envExample, /VITE_SUPABASE_ANON_KEY=/);
  assert.match(readme, /Supabase CMS Setup/);
  assert.match(readme, /Do not commit real `\.env` values/);
});

test('Supabase CMS schema migration covers workshops and payments', () => {
  const migration = read('../supabase/migrations/20260508000000_create_workshop_cms.sql');

  for (const table of ['workshops', 'workshop_locales', 'workshop_prices', 'payment_methods', 'registrations', 'payment_proofs']) {
    assert.match(migration, new RegExp(`create table public\\.${table}`));
  }

  for (const status of ['draft', 'published', 'archived', 'pending', 'awaiting_payment', 'payment_submitted', 'confirmed', 'cancelled', 'refunded']) {
    assert.match(migration, new RegExp(`'${status}'`));
  }

  assert.match(migration, /workshop_currency.*'MYR'.*'IDR'/s);
  assert.match(migration, /workshop_country.*'MY'.*'ID'/s);
  assert.match(migration, /payment_method_type.*'bank_transfer'.*'static_qr'/s);
  assert.match(migration, /slug text not null unique/);
  assert.match(migration, /references public\.workshops\(id\)/);
});

test('Supabase CMS RLS migration protects admin data and public registration', () => {
  const migration = read('../supabase/migrations/20260508001000_add_workshop_cms_rls.sql');

  for (const table of ['admin_users', 'workshops', 'workshop_locales', 'workshop_prices', 'payment_methods', 'registrations', 'payment_proofs']) {
    assert.match(migration, new RegExp(`alter table public\\.${table} enable row level security`));
  }

  assert.match(migration, /create or replace function public\.is_cms_admin\(\)/);
  assert.match(migration, /auth\.uid\(\)/);
  assert.match(migration, /for select\s+using \(status = 'published'\)/s);
  assert.match(migration, /for insert\s+with check \(true\)/s);
  assert.match(migration, /for all\s+using \(public\.is_cms_admin\(\)\)/s);
  assert.match(migration, /for select\s+using \(public\.is_cms_admin\(\)\)/s);
});

test('admin users RPC migration adds role and create/delete functions', () => {
  const migration = read('../supabase/migrations/20260703000000_add_admin_users_role_and_rpcs.sql');

  assert.match(migration, /add column if not exists role text not null default 'admin'/);
  assert.match(migration, /admin_users_role_check/);
  assert.match(migration, /create or replace function public\.create_cms_admin/);
  assert.match(migration, /create or replace function public\.list_cms_admins/);
  assert.match(migration, /create or replace function public\.delete_cms_admin/);
  assert.match(migration, /security definer/);
  assert.match(migration, /is_cms_admin\(\)/);
  assert.match(migration, /p_user_id = auth\.uid\(\)/);
  assert.match(migration, /extensions\.crypt/);
});

test('Supabase CMS client and domain helpers are typed', () => {
  const packageJson = read('../package.json');
  const supabaseClient = read('./lib/supabase.ts');
  const workshopTypes = read('./types/workshop.ts');
  const registrationTypes = read('./types/registration.ts');
  const workshops = read('./lib/workshops.ts');
  const registrations = read('./lib/registrations.ts');

  assert.match(packageJson, /"@supabase\/supabase-js"/);
  assert.match(supabaseClient, /createClient<Database>/);
  assert.match(supabaseClient, /import\.meta\.env\.VITE_SUPABASE_URL/);
  assert.match(supabaseClient, /import\.meta\.env\.VITE_SUPABASE_ANON_KEY/);
  assert.match(workshopTypes, /export type WorkshopStatus = 'draft' \| 'published' \| 'archived'/);
  assert.match(workshopTypes, /export type WorkshopCurrency = 'MYR' \| 'IDR'/);
  assert.match(workshopTypes, /export type PaymentMethodType = 'bank_transfer' \| 'static_qr'/);
  assert.match(registrationTypes, /export type RegistrationStatus =/);
  assert.match(workshops, /export async function listPublishedWorkshops/);
  assert.match(workshops, /export async function getWorkshopBySlug/);
  assert.match(registrations, /export async function createRegistration/);
});

test('admin route has protected dashboard shell and auth helpers', () => {
  const app = read('./App.tsx');
  const auth = read('./lib/auth.ts');
  const login = read('./pages/admin/AdminLoginPage.tsx');
  const dashboard = read('./pages/admin/AdminDashboardPage.tsx');
  const layout = read('./components/admin/AdminLayout.tsx');

  assert.match(app, /\/admin/);
  assert.match(app, /<AdminDashboardPage/);
  assert.match(auth, /getSession/);
  assert.match(auth, /signInWithPassword/);
  assert.match(auth, /signOut/);
  assert.match(login, /Admin Login/);
  assert.match(login, /type="email"/);
  assert.match(login, /type="password"/);
  assert.match(dashboard, /ProtectedAdminRoute/);
  assert.match(dashboard, /AdminLayout/);
  assert.match(layout, /Users/);
  assert.match(layout, /Registrations/);
  assert.match(layout, /Inner Compass Page/);
  assert.match(layout, /\/admin\/users/);
  assert.match(layout, /\/admin\/registrations/);
  assert.match(layout, /\/admin\/inner-compass/);
});

test('admin workshop basics flow has list, editor, and validation helpers', () => {
  const app = read('./App.tsx');
  const workshops = read('./lib/workshops.ts');
  const listPage = read('./pages/admin/WorkshopsPage.tsx');
  const editorPage = read('./pages/admin/WorkshopEditorPage.tsx');
  const basicsForm = read('./components/admin/WorkshopBasicsForm.tsx');

  assert.match(app, /\/admin\/workshops\/new/);
  assert.match(app, /<WorkshopEditorPage/);
  assert.match(app, /<DashboardPage \/>/);
  assert.match(workshops, /export function isValidWorkshopSlug/);
  assert.match(workshops, /export function isValidWorkshopCapacity/);
  assert.match(workshops, /export async function listAdminWorkshops/);
  assert.match(workshops, /export async function getAdminWorkshopById/);
  assert.match(workshops, /export async function createWorkshop/);
  assert.match(workshops, /export async function updateWorkshop/);
  assert.match(listPage, /no-op stub/);
  assert.match(editorPage, /WorkshopBasicsForm/);
  assert.match(editorPage, /createWorkshop/);
  assert.match(editorPage, /updateWorkshop/);
  assert.match(basicsForm, /Slug is required/);
  assert.match(basicsForm, /Capacity must be positive/);
  assert.match(basicsForm, /draft/);
  assert.match(basicsForm, /published/);
  assert.match(basicsForm, /archived/);
});

test('admin users page lists, creates, and removes admins via RPC', () => {
  const app = read('./App.tsx');
  const usersLib = read('./lib/users.ts');
  const usersPage = read('./pages/admin/UsersPage.tsx');
  const userTypes = read('./types/user.ts');
  const database = read('./types/database.ts');

  assert.match(app, /<UsersPage \/>/);
  assert.match(app, /\/admin\/users/);
  assert.match(usersLib, /export async function listAdminUsers/);
  assert.match(usersLib, /export async function createAdminUser/);
  assert.match(usersLib, /export async function deleteAdminUser/);
  assert.match(usersLib, /create_cms_admin/);
  assert.match(usersLib, /list_cms_admins/);
  assert.match(usersLib, /delete_cms_admin/);
  assert.match(usersPage, /Add admin/);
  assert.match(usersPage, /Create admin/);
  assert.match(usersPage, /Remove/);
  assert.match(usersPage, /isSelf|currentUserId/);
  assert.match(userTypes, /export type AdminUser/);
  assert.match(userTypes, /export type AdminRole/);
  assert.match(database, /create_cms_admin/);
  assert.match(database, /list_cms_admins/);
  assert.match(database, /delete_cms_admin/);
});

test('admin localized content editor supports BM, ID, and optional EN', () => {
  const workshops = read('./lib/workshops.ts');
  const editorPage = read('./pages/admin/WorkshopEditorPage.tsx');
  const contentForm = read('./components/admin/WorkshopContentForm.tsx');

  assert.match(workshops, /export type WorkshopContentInput/);
  assert.match(workshops, /export async function listWorkshopLocaleContent/);
  assert.match(workshops, /export async function upsertWorkshopLocaleContent/);
  assert.match(workshops, /export function hasRequiredDefaultLocaleContent/);
  assert.match(editorPage, /WorkshopContentForm/);
  assert.match(contentForm, /Bahasa Malaysia/);
  assert.match(contentForm, /Bahasa Indonesia/);
  assert.match(contentForm, /English optional/);
  assert.match(contentForm, /headline/);
  assert.match(contentForm, /subheadline/);
  assert.match(contentForm, /description/);
  assert.match(contentForm, /cta_label/);
  assert.match(contentForm, /registration_message/);
  assert.match(contentForm, /sections_json/);
  assert.match(contentForm, /Default-locale content is required before publishing/);
});

test('inner compass admin editor sections are collapsible', () => {
  const editorPage = read('./pages/admin/InnerCompassEditorPage.tsx');

  assert.match(editorPage, /collapsedGroups/);
  assert.match(editorPage, /collapsedGroups\[groupId\] \?\? true/);
  assert.match(editorPage, /aria-expanded/);
  assert.match(editorPage, /Collapse/);
  assert.match(editorPage, /Expand/);
});

test('admin pricing and manual payment forms support MYR, IDR, bank transfer, and static QR', () => {
  const workshops = read('./lib/workshops.ts');
  const editorPage = read('./pages/admin/WorkshopEditorPage.tsx');
  const pricingForm = read('./components/admin/WorkshopPricingForm.tsx');
  const paymentForm = read('./components/admin/PaymentMethodsForm.tsx');

  assert.match(workshops, /export type WorkshopPriceInput/);
  assert.match(workshops, /export type PaymentMethodInput/);
  assert.match(workshops, /export async function listWorkshopPrices/);
  assert.match(workshops, /export async function upsertWorkshopPrice/);
  assert.match(workshops, /export async function listWorkshopPaymentMethods/);
  assert.match(workshops, /export async function upsertWorkshopPaymentMethod/);
  assert.match(editorPage, /WorkshopPricingForm/);
  assert.match(editorPage, /PaymentMethodsForm/);
  assert.match(pricingForm, /MYR/);
  assert.match(pricingForm, /IDR/);
  assert.match(paymentForm, /bank_transfer/);
  assert.match(paymentForm, /static_qr/);
  assert.match(paymentForm, /qr_image_url/);
  assert.match(paymentForm, /is_active/);
});

test('public CMS workshop page renders published workshop data by slug', () => {
  const app = read('./App.tsx');
  const publicPage = read('./pages/WorkshopPublicPage.tsx');
  const workshops = read('./lib/workshops.ts');

  assert.match(app, /<WorkshopPublicPage/);
  assert.match(app, /the-inner-compass-workshop/);
  assert.match(publicPage, /getWorkshopBySlug/);
  assert.match(publicPage, /workshop_locales/);
  assert.match(publicPage, /workshop_prices/);
  assert.match(publicPage, /payment_methods/);
  assert.match(publicPage, /show_remaining_seats/);
  assert.match(publicPage, /active payment methods/);
  assert.match(workshops, /eq\('status', 'published'\)/);
  assert.match(workshops, /is_active/);
});

test('public registration form validates visitor details and shows manual payment instructions', () => {
  const publicPage = read('./pages/WorkshopPublicPage.tsx');
  const registrationForm = read('./components/workshop/RegistrationForm.tsx');
  const instructions = read('./components/workshop/PaymentInstructions.tsx');
  const registrations = read('./lib/registrations.ts');

  assert.match(publicPage, /RegistrationForm/);
  assert.match(registrationForm, /full_name/);
  assert.match(registrationForm, /email/);
  assert.match(registrationForm, /phone/);
  assert.match(registrationForm, /country/);
  assert.match(registrationForm, /notes/);
  assert.match(registrationForm, /payment_method_id/);
  assert.match(registrationForm, /validateRegistrationForm/);
  assert.match(registrationForm, /PaymentInstructions/);
  assert.match(instructions, /instructions/);
  assert.match(registrations, /export function canAcceptRegistration/);
  assert.match(registrations, /awaiting_payment/);
});

test('optional payment proof handling stores access-controlled uploads', () => {
  const proofUpload = read('./components/workshop/PaymentProofUpload.tsx');
  const registrations = read('./lib/registrations.ts');
  const storage = read('./lib/storage.ts');

  assert.match(proofUpload, /PaymentProofUpload/);
  assert.match(proofUpload, /payment_submitted/);
  assert.match(proofUpload, /uploadPaymentProof/);
  assert.match(registrations, /export async function createPaymentProof/);
  assert.match(registrations, /export async function markRegistrationPaymentSubmitted/);
  assert.match(storage, /payment-proofs/);
  assert.match(storage, /uploadPaymentProof/);
  assert.match(storage, /getPaymentProofPath/);
});

test('admin registration review supports filtering, details, and status updates', () => {
  const app = read('./App.tsx');
  const registrationsPage = read('./pages/admin/RegistrationsPage.tsx');
  const detailPage = read('./pages/admin/RegistrationDetailPage.tsx');
  const statusSelect = read('./components/admin/RegistrationStatusSelect.tsx');
  const registrations = read('./lib/registrations.ts');

  assert.match(app, /RegistrationsPage/);
  assert.match(app, /RegistrationDetailPage/);
  assert.match(registrationsPage, /listRegistrationsByWorkshop/);
  assert.match(registrationsPage, /filterStatus/);
  assert.match(detailPage, /getRegistrationById/);
  assert.match(detailPage, /RegistrationStatusSelect/);
  assert.match(statusSelect, /confirmed/);
  assert.match(statusSelect, /cancelled/);
  assert.match(statusSelect, /refunded/);
  assert.match(statusSelect, /pending/);
  assert.match(registrations, /export async function getRegistrationById/);
  assert.match(registrations, /export async function updateRegistrationStatus/);
});

test('MVP notifications keep provider secrets out of frontend and support WhatsApp links', () => {
  const notifications = read('./lib/notifications.ts');
  const statusSelect = read('./components/admin/RegistrationStatusSelect.tsx');
  const registrationForm = read('./components/workshop/RegistrationForm.tsx');
  const spec = read('../SPEC.md');

  assert.match(notifications, /createWhatsAppNotificationUrl/);
  assert.match(notifications, /wa\.me/);
  assert.match(notifications, /notifyRegistrationSubmitted/);
  assert.match(notifications, /notifyPaymentConfirmed/);
  assert.match(statusSelect, /notifyPaymentConfirmed/);
  assert.match(registrationForm, /notifyRegistrationSubmitted/);
  assert.match(spec, /Store provider secrets in frontend code/);
});

test('Inner Compass seed data maps current workshop into CMS shape', () => {
  const seed = read('../supabase/seed.sql');
  const app = read('./App.tsx');

  assert.match(seed, /the-inner-compass-workshop/);
  assert.match(seed, /The Inner Compass Workshop/);
  assert.match(seed, /'ms'/);
  assert.match(seed, /'id'/);
  assert.match(seed, /MYR/);
  assert.match(seed, /IDR/);
  assert.match(seed, /bank_transfer/);
  assert.match(seed, /static_qr/);
  assert.match(app, /<InnerCompassWorkshopPage \/>/);
});

test('CMS MVP release checklist covers auth, RLS, registration, capacity, and existing pages', () => {
  const plan = read('../tasks/plan.md');
  const todo = read('../tasks/todo.md');
  const app = read('./App.tsx');
  const registrations = read('./lib/registrations.ts');
  const rls = read('../supabase/migrations/20260508001000_add_workshop_cms_rls.sql');

  assert.match(plan, /End-to-end QA and release checklist/);
  assert.match(plan, /Admin auth blocks public access/);
  assert.match(plan, /Anonymous user cannot edit CMS data/);
  assert.match(plan, /Registration works for Malaysia and Indonesia payment methods/);
  assert.match(plan, /Capacity limit cannot be bypassed through UI/);
  assert.match(todo, /End-to-end QA and release checklist/);
  assert.match(app, /AdminDashboardPage/);
  assert.match(app, /PesanCintaHomePage/);
  assert.match(app, /InnerCompassWorkshopPage/);
  assert.match(registrations, /canAcceptRegistration/);
  assert.match(rls, /public\.is_cms_admin\(\)/);
});

test('workshop landing page content matches the Batch 5 Bali and Batch 6 Makassar flyers', () => {
  const app = read('./App.tsx');
  const content = read('./content/landing.ts');
  const contentJson = read('../supabase/seed/innerCompassSeed.json');
  const dataAdapter = read('./content/innerCompassData.ts');
  const hero = read('./components/Hero.tsx');
  const footer = read('./components/ContactFooter.tsx');
  const mobileCta = read('./components/MobileFloatingCta.tsx');
  const desktopCta = read('./components/DesktopFloatingCta.tsx');
  const empathy = read('./components/EmpathySection.tsx');
  const pillars = read('./components/WorkshopPillars.tsx');
  const trainers = read('./components/TrainerProfiles.tsx');
  const workshop = read('./pages/InnerCompassWorkshopPage.tsx');
  const switcher = read('./components/LanguageSwitcher.tsx');
  const homeHtml = read('../index.html');
  const workshopHtml = read('../the-inner-compass-workshop/index.html');
  const viteConfig = read('../vite.config.ts');
  const vercelConfig = read('../vercel.json');

  assert.match(homeHtml, /<title>Pesan Cinta — Ruang untuk Pulang ke Diri Sendiri<\/title>/);
  assert.match(homeHtml, /og:title" content="Pesan Cinta — Ruang untuk Pulang ke Diri Sendiri"/);
  assert.match(workshopHtml, /<title>The Inner Compass Batch 5 Bali &amp; Batch 6 Makassar<\/title>/);
  assert.match(workshopHtml, /og:title" content="The Inner Compass Batch 5 Bali &amp; Batch 6 Makassar"/);
  assert.match(workshopHtml, /og:image" content="https:\/\/pesancinta\.my\/uploads\/ticw-batch-5-bali-2027\.jpeg"/);
  assert.match(workshopHtml, /twitter:image" content="https:\/\/pesancinta\.my\/uploads\/ticw-batch-5-bali-2027\.jpeg"/);
  assert.match(content, /22-24 Januari 2027/);
  assert.match(content, /17-18 April 2027/);
  assert.doesNotMatch(content, /Kota Kinabalu/);
  assert.match(viteConfig, /the-inner-compass-workshop\/index\.html/);
  assert.match(vercelConfig, /"source": "\/the-inner-compass-workshop"/);
  assert.match(vercelConfig, /"destination": "\/the-inner-compass-workshop\/index\.html"/);

  assert.match(content, /defaultLocale: WorkshopLocale/);
  assert.match(dataAdapter, /supabase\.rpc\('get_inner_compass_content'\)/);
  assert.match(workshop, /fetchInnerCompassContent/);
  assert.match(contentJson, /"defaultLocale": "ms"/);
  assert.match(contentJson, /"localeOrder":\s*\[\s*"ms",\s*"id",\s*"en"\s*\]/);
  assert.match(contentJson, /Hidupmu,/);
  assert.match(contentJson, /Kamu Navigatornya\./);
  assert.match(contentJson, /Your life,/);
  assert.match(contentJson, /You navigate it\./);
  assert.match(contentJson, /Hanya 40 Kursi/);
  assert.match(contentJson, /Hanya 40 Kerusi/);
  assert.match(contentJson, /Only 40 Seats/);
  assert.match(contentJson, /Daftar Sekarang/);
  assert.match(contentJson, /Register Now/);
  assert.doesNotMatch(contentJson, /Amankan Kursi Saya|Amankan Kerusi Saya|Secure My Seat/);
  assert.match(hero, /content\.headlineLines/);
  assert.match(hero, /content\.ctaLabel/);

  assert.equal((contentJson.match(/"title": "/g) ?? []).length >= 12, true);
  assert.match(contentJson, /Trainer Berpengalaman & Profesional/);
  assert.match(contentJson, /Experienced & Professional Trainers/);
  assert.match(contentJson, /Investment diinformasikan via WhatsApp/);
  assert.match(footer, /content\.investmentText/);
  assert.match(workshop, /localStorage\.getItem/);
  assert.match(workshop, /localStorage\.setItem/);
  assert.match(workshop, /try \{/);
  assert.match(switcher, /aria-pressed=\{isActive\}/);
  assert.match(switcher, /Switch language to/);
  assert.match(switcher, /aria-expanded=\{isOpen\}/);
  assert.match(switcher, /localeIcons/);
  assert.match(switcher, /isMobileVisible/);
  assert.match(workshop, /addEventListener\('scroll'/);
  assert.match(workshop, /isScrollIdle/);
  assert.match(workshop, /setIsScrollIdle\(false\)/);
  assert.match(workshop, /<DesktopFloatingCta href=\{registrationUrl\} label=\{content\.hero\.ctaLabel\} isVisible=\{isScrollIdle && !isHeroInView\} onRegister=\{\(\) => setIsRegisterOpen\(true\)\} \/>/);
  assert.match(workshop, /setIsMobileSwitcherVisible\(false\)/);
  assert.match(mobileCta, /sm:hidden/);
  assert.match(mobileCta, /location="mobile-floating"/);
  assert.match(mobileCta, /isVisible/);
  assert.match(desktopCta, /hidden sm:flex/);
  assert.match(desktopCta, /bottom-8 right-8/);
  assert.match(desktopCta, /location="desktop-floating"/);
  assert.match(desktopCta, /isVisible/);
  assert.match(empathy, /key=\{index\}/);
  assert.match(pillars, /key=\{index\}/);
  assert.match(trainers, /key=\{index\}/);

  assert.equal(content.includes('export const registrationUrl'), false);
  assert.equal(content.includes('export const whyParagraphs'), false);
  assert.equal(content.includes('export const investmentText'), false);

  assert.equal(app.includes('EventDetails'), false);
  assert.equal(workshop.includes('EventDetails'), false);
});

test('Inside The Room gallery groups proof photos into Batch 2 and Batch 3 filters', () => {
  const content = read('./content/landing.ts');
  const contentJson = read('../supabase/seed/innerCompassSeed.json');
  const dataAdapter = read('./content/innerCompassData.ts');
  const photoProof = read('./components/PhotoProof.tsx');
  const imageSlider = read('./components/ui/image-auto-slider.tsx');
  const workshop = read('./pages/InnerCompassWorkshopPage.tsx');

  assert.match(photoProof, /proofPhotoGroups: string\[\]\[\]/);
  assert.match(photoProof, /batchThreePhotoGroups: string\[\]\[\]/);
  assert.match(contentJson, /\/ticw-makassar\/ticw_makassar_1\.jpeg/);
  assert.match(dataAdapter, /fetchInnerCompassContent/);
  assert.match(workshop, /proofPhotoGroups=\{data\.photoGroups\.proof\}/);
  assert.match(photoProof, /All/);
  assert.match(photoProof, /Batch 3/);
  assert.match(photoProof, /Batch 2/);
  assert.match(photoProof, /ImageAutoSlider/);
  assert.match(photoProof, /galleryImages/);
  assert.match(photoProof, /batchThreeImages/);
  assert.match(photoProof, /batchTwoImages/);
  assert.match(imageSlider, /ticw-image-auto-slider/);
  assert.match(imageSlider, /ticw-image-auto-slider-reverse/);
  assert.match(imageSlider, /topRowImages/);
  assert.match(imageSlider, /bottomRowImages/);
  assert.match(imageSlider, /renderSliderRow/);
  assert.match(imageSlider, /translateX\(-50%\)/);
  assert.match(imageSlider, /translateX\(-50%\)[\s\S]*translateX\(0\)/);
});

test('Inside The Room gallery no longer uses absolute FLIP layout that can collapse section height', () => {
  const photoProof = read('./components/PhotoProof.tsx');

  assert.doesNotMatch(photoProof, /FlipReveal/);
  assert.doesNotMatch(photoProof, /FlipRevealItem/);
  assert.doesNotMatch(photoProof, /grid-flow-dense/);
  assert.doesNotMatch(photoProof, /loadedCards/);
});

test('workshop landing page adds animated testimonials section with participant content', () => {
  const workshop = read('./pages/InnerCompassWorkshopPage.tsx');
  const content = read('./content/landing.ts');
  const contentJson = read('../supabase/seed/innerCompassSeed.json');
  const dataAdapter = read('./content/innerCompassData.ts');
  const testimonials = read('./components/WorkshopTestimonials.tsx');
  const column = read('./components/ui/testimonials-columns-1.tsx');

  assert.match(workshop, /import \{ WorkshopTestimonials \}/);
  assert.match(workshop, /photoProof: \(\s*<PhotoProof/);
  assert.match(workshop, /testimonials: <WorkshopTestimonials content=\{content\.testimonials\} \/>/);
  assert.match(workshop, /trainers: <TrainerProfiles content=\{content\.trainers\} \/>/);
  assert.match(contentJson, /"testimonials": \{/);
  assert.match(contentJson, /The space helped me notice what my body had been saying quietly/);
  assert.match(contentJson, /Participant reflections on safety, clarity/);
  assert.doesNotMatch(contentJson, /Dummy|dummy|sementara|temporary/i);
  assert.match(testimonials, /TestimonialsColumn/);
  assert.match(testimonials, /firstColumn/);
  assert.match(testimonials, /secondColumn/);
  assert.match(testimonials, /thirdColumn/);
  assert.match(column, /export type Testimonial/);
  assert.match(column, /repeat: Infinity/);
  assert.match(column, /from 'framer-motion'/);
});

test('public pages carry search, sharing and AI-crawler metadata', () => {
  const site = 'https://pesancinta.my';
  const entries = {
    '../index.html': `${site}/`,
    '../the-inner-compass-workshop/index.html': `${site}/the-inner-compass-workshop`,
    '../disconnect-to-reconnect/index.html': `${site}/disconnect-to-reconnect`,
    '../tuhan-kenapa-saya/index.html': `${site}/tuhan-kenapa-saya`,
  };

  for (const [file, url] of Object.entries(entries)) {
    const html = read(file);
    assert.equal(html.match(/<title>/g)?.length, 1, `${file} has one title`);
    assert.ok(html.includes(`<link rel="canonical" href="${url}" />`), `${file} canonical`);
    assert.ok(html.includes(`property="og:url" content="${url}"`), `${file} og:url`);
    assert.match(html, /name="robots" content="index, follow/);
    assert.match(html, /property="og:site_name" content="Pesan Cinta"/);
    assert.match(html, /rel="icon" href="\/favicon\.ico"/);
    assert.match(html, /rel="apple-touch-icon" href="\/apple-touch-icon\.png"/);
    // Social platforms need absolute image URLs.
    assert.match(html, /property="og:image" content="https:\/\/pesancinta\.my\//);
    assert.match(html, /name="twitter:image" content="https:\/\/pesancinta\.my\//);
    // The static copy is injected into this exact empty root at build time.
    assert.ok(html.includes('<div id="root"></div>'), `${file} keeps an empty root`);
  }

  // The home share image is the evergreen brand card, not an event poster.
  const homeHtml = read('../index.html');
  assert.match(homeHtml, /property="og:image" content="https:\/\/pesancinta\.my\/og\.jpg"/);
  assert.doesNotMatch(homeHtml, /g17\.jpeg/);
  for (const asset of ['og.jpg', 'favicon.ico', 'icon-192.png', 'apple-touch-icon.png', 'logo-pesan-cinta.png']) {
    assert.ok(existsSync(new URL(`../public/${asset}`, import.meta.url)), `${asset} exists`);
  }

  const robots = read('../public/robots.txt');
  assert.match(robots, /User-agent: \*\nAllow: \/\nDisallow: \/admin/);
  assert.match(robots, /Sitemap: https:\/\/pesancinta\.my\/sitemap\.xml/);

  const sitemap = read('../public/sitemap.xml');
  for (const url of Object.values(entries)) {
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap lists ${url}`);
  }

  // Structured data and the crawlable copy come from the page content itself.
  const seo = read('./seo/staticPages.ts');
  const viteConfig = read('../vite.config.ts');
  assert.match(seo, /from '\.\.\/content\/pesanCintaHome'/);
  assert.match(seo, /from '\.\.\/content\/landing'/);
  assert.match(seo, /'@type': 'Organization'/);
  assert.match(seo, /'@type': 'Event'/);
  assert.match(seo, /\.js \.static-content\{display:none\}/);
  for (const file of Object.keys(entries)) {
    assert.ok(seo.includes(`'${file.replace('../', '')}':`), `static page for ${file}`);
  }
  assert.match(viteConfig, /staticSeo\(\)/);
  assert.match(viteConfig, /fileName: 'llms\.txt'/);

  // The home page must not replace its descriptive title at runtime.
  const homePage = read('./pages/PesanCintaHomePage.tsx');
  assert.doesNotMatch(homePage, /document\.title = homeTitle;/);
});
