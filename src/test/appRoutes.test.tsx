import { Suspense } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRouter } from '@/app/router';
import {
  MATERIAL_3D_DECK_MAP,
  MATERIAL_HERO_BACKDROP_MAP,
  MATERIAL_SINGLE_SHOWCASE_MAP,
} from '@/constants/material3dDecks';
import { PRODUCT_GALLERY_MAP, SERVICE_GALLERY_MAP } from '@/constants/serviceMedia';
import { SiteContentProvider } from '@/store/useSiteContent';
import { ThemeProvider } from '@/store/useTheme';

function renderRoute(initialEntry: string) {
  return render(
    <ThemeProvider>
      <SiteContentProvider>
        <MemoryRouter initialEntries={[initialEntry]}>
          <Suspense fallback={<div>Loading...</div>}>
            <AppRouter />
          </Suspense>
        </MemoryRouter>
      </SiteContentProvider>
    </ThemeProvider>,
  );
}

describe('Core routes and interactive forms smoke tests', () => {
  it('renders Home page hero CTAs and trust showcase', async () => {
    renderRoute('/');
    expect(
      await screen.findByRole(
        'link',
        { name: /Explore Facility Services/i },
        { timeout: 15000 },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Request a Free Site Visit/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Our Trusted Corporate & Enterprise Customers/i),
    ).toBeInTheDocument();
    expect(screen.getAllByText('CBRE').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Flipkart').length).toBeGreaterThan(0);
    await waitFor(() => {
      expect(document.title).toBe('Facility Management Company in Bangalore | Eagle GFS');
    });
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Complete Facility Care & Commercial Supply Solutions for Modern Workspaces/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/80\+ Authorized Partner Brands/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Across Core Trades/i),
    ).not.toBeInTheDocument();
  }, 20000);

  it('renders Dedicated Team below MD and Reach & Presence on About page', async () => {
    renderRoute('/about');
    expect(
      await screen.findByText(/Our Dedicated Team For Your Service/i, {}, { timeout: 8000 }),
    ).toBeInTheDocument();
    expect(screen.getByText('Megha')).toBeInTheDocument();
    expect(screen.getByText('Murugan N')).toBeInTheDocument();
    expect(screen.getByText('Bindu')).toBeInTheDocument();
    expect(screen.getByText('Vijesh')).toBeInTheDocument();
    expect(screen.getByText('Mary Magdalene')).toBeInTheDocument();
    expect(screen.getByText('Sanker')).toBeInTheDocument();

    const maryCard = screen.getByRole('button', {
      name: /Mary Magdalene — Sr\.MANAGER,BDM&CRM/i,
    });
    expect(maryCard).toHaveAttribute('aria-pressed', 'false');
    fireEvent.mouseEnter(maryCard);
    expect(maryCard).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('+91 80504 28890')).toBeInTheDocument();
    expect(screen.getByText('bdm@eaglegroupsindia.com')).toBeInTheDocument();
    expect(
      screen.getByText('bdm@eaglegroupsindia.com').closest('a'),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('https://mail.google.com/mail/?view=cm&fs=1&to=bdm%40eaglegroupsindia.com'),
    );
    expect(
      screen.getByText('+91 80504 28890').closest('a'),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/918050428890'),
    );
    expect(screen.getByText('+91 90350 69019')).toBeInTheDocument();
    expect(screen.getByText('vijesh@eaglegroupsindia.com')).toBeInTheDocument();
    expect(screen.getByText('+91 80504 29402')).toBeInTheDocument();
    expect(screen.getByText('murugan@eaglegroupsindia.com')).toBeInTheDocument();
    expect(screen.getByText('internalaudit@eaglegroupsindia.com')).toBeInTheDocument();
    expect(screen.getByText('bindu@eaglegroupsindia.com')).toBeInTheDocument();
    expect(screen.getByText('+91 90350 69015')).toBeInTheDocument();
    expect(screen.getByText('sales@eaglegroupsindia.com')).toBeInTheDocument();
    expect(screen.getAllByText('+91 96861 24289').length).toBe(2);

    expect(screen.getByText('Our Reach & Presence')).toBeInTheDocument();
    expect(screen.getByText('Karnataka')).toBeInTheDocument();
    expect(screen.getByText('Bengaluru (HQ)')).toBeInTheDocument();
    expect(screen.getByText('Tamil Nadu')).toBeInTheDocument();
    expect(screen.getByText('Delhi – National Capital Region')).toBeInTheDocument();
    expect(
      screen.queryByText(/Simple Step-by-Step Support/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Our Trusted Corporate & Enterprise Customers/i),
    ).not.toBeInTheDocument();
  }, 12000);

  it('renders Contact page with Wilson Garden map and validates inquiry phone/email', async () => {
    renderRoute('/contact');
    expect(
      await screen.findByText(/Bengaluru Coordination Desk/i, {}, { timeout: 8000 }),
    ).toBeInTheDocument();
    expect(
      screen.getByTitle(/Eagle GFS Wilson Garden Bengaluru Office Location Map/i),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('Enter your name'), {
      target: { value: 'Ramesh' },
    });
    fireEvent.change(
      screen.getByPlaceholderText('Hotel, factory, or office name'),
      { target: { value: 'Apex Towers' } },
    );
    fireEvent.change(screen.getByPlaceholderText('Your phone number'), {
      target: { value: '123' },
    });
    fireEvent.change(screen.getByPlaceholderText('name@company.com'), {
      target: { value: 'ramesh@apextowers.in' },
    });
    fireEvent.change(
      screen.getByPlaceholderText(/Share what maintenance work/i),
      { target: { value: 'Need monthly AMC quote' } },
    );

    const quoteSubmitButton = screen
      .getAllByRole('button', { name: /Get a Quote/i })
      .find((btn) => btn.getAttribute('type') === 'submit');
    expect(quoteSubmitButton).toBeDefined();
    fireEvent.click(quoteSubmitButton!);
    expect(
      await screen.findByText(/valid 10–15 digit Indian or international phone number/i),
    ).toBeInTheDocument();
  });

  it('renders Services and Products routes cleanly without broken extra photo grids', async () => {
    const svcView = renderRoute('/services');
    expect(
      await screen.findByText(
        /All 12 Facility Maintenance Services/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Electrical Works').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Plumbing Works').length).toBeGreaterThan(0);
    expect(
      screen.queryByText(/Service-Wise Material Supply Brands/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Systems & Execution Showcase/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Safety-First Execution/i),
    ).not.toBeInTheDocument();
    svcView.unmount();

    renderRoute('/products');
    expect(
      await screen.findByText('Electricals & Lighting', {}, { timeout: 8000 }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Circuit Breakers & Panels'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Eagle GFS Supply Specification/i),
    ).not.toBeInTheDocument();
  }, 12000);

  it('renders material-specific brochure brands on detail pages', async () => {
    const prodDetailView = renderRoute('/products/plumbing-sanitaryware');
    expect(
      await screen.findByText(
        /Plumbing & Sanitaryware — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getAllByText('KOHLER').length).toBeGreaterThan(0);
    const plumbMarquee = document.querySelector(
      '[data-product-marquee="plumbing-sanitaryware"]',
    );
    expect(plumbMarquee).toBeInTheDocument();
    expect(plumbMarquee?.querySelectorAll('img').length).toBe(20);
    expect(
      document.querySelector('[data-product-supply-brief="plumbing-sanitaryware"]'),
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-material-3d-stage="plumbing-sanitaryware"]'),
    ).toBeInTheDocument();
    expect(document.querySelector('[data-product-touch-mode]')).not.toBeInTheDocument();
    prodDetailView.unmount();

    const elecProdView = renderRoute('/products/electricals-lightings');
    expect(
      await screen.findByText(/Electricals & Lighting — Partner Brands Supplied/i, {}, { timeout: 8000 }),
    ).toBeInTheDocument();
    const elecMarquee = document.querySelector('[data-product-marquee="electricals-lightings"]');
    expect(elecMarquee).toBeInTheDocument();
    expect(elecMarquee?.querySelectorAll('img').length).toBe(20);
    expect(
      screen.queryByText(/Supplied Product Range/i),
    ).not.toBeInTheDocument();
    expect(
      document.querySelector('[data-product-supply-brief="electricals-lightings"]'),
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-material-3d-stage="electricals-lightings"]'),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Procurement Overview/i)).not.toBeInTheDocument();
    expect(document.querySelector('[data-product-touch-mode]')).not.toBeInTheDocument();
    elecProdView.unmount();

    const electronicsProdView = renderRoute('/products/electronics-materials');
    expect(
      await screen.findByText(
        /Electronics Materials — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    const electronicsMarquee = document.querySelector(
      '[data-product-marquee="electronics-materials"]',
    );
    expect(electronicsMarquee).toBeInTheDocument();
    expect(electronicsMarquee?.querySelectorAll('img').length).toBe(20);
    electronicsProdView.unmount();

    const hardwareProdView = renderRoute('/products/hardware-painting');
    expect(
      await screen.findByText(
        /Hardware & Painting — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    const hardwareMarquee = document.querySelector(
      '[data-product-marquee="hardware-painting"]',
    );
    expect(hardwareMarquee).toBeInTheDocument();
    expect(hardwareMarquee?.querySelectorAll('img').length).toBe(20);
    hardwareProdView.unmount();

    const carpentryProdView = renderRoute('/products/carpentry-tools');
    expect(
      await screen.findByText(
        /Carpentry & Tools — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    const carpentryMarquee = document.querySelector(
      '[data-product-marquee="carpentry-tools"]',
    );
    expect(carpentryMarquee).toBeInTheDocument();
    expect(carpentryMarquee?.querySelectorAll('img').length).toBe(20);
    carpentryProdView.unmount();

    const toolsProdView = renderRoute('/products/tools-equipment');
    expect(
      await screen.findByText(
        /Tools & Equipment — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    const toolsMarquee = document.querySelector(
      '[data-product-marquee="tools-equipment"]',
    );
    expect(toolsMarquee).toBeInTheDocument();
    expect(toolsMarquee?.querySelectorAll('img').length).toBe(20);
    toolsProdView.unmount();

    const cutleryProdView = renderRoute('/products/cutlery-crockeries');
    expect(
      await screen.findByText(
        /Cutlery & Crockeries — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    const cutleryMarquee = document.querySelector(
      '[data-product-marquee="cutlery-crockeries"]',
    );
    expect(cutleryMarquee).toBeInTheDocument();
    expect(cutleryMarquee?.querySelectorAll('img').length).toBe(20);
    cutleryProdView.unmount();

    const housekeepingProdView = renderRoute('/products/housekeeping-materials');
    expect(
      await screen.findByText(
        /Housekeeping Materials — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    const housekeepingMarquee = document.querySelector(
      '[data-product-marquee="housekeeping-materials"]',
    );
    expect(housekeepingMarquee).toBeInTheDocument();
    expect(housekeepingMarquee?.querySelectorAll('img').length).toBe(20);
    housekeepingProdView.unmount();

    const officeProdView = renderRoute('/products/office-equipments');
    expect(
      await screen.findByText(
        /Office Equipments — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    const officeMarquee = document.querySelector(
      '[data-product-marquee="office-equipments"]',
    );
    expect(officeMarquee).toBeInTheDocument();
    expect(officeMarquee?.querySelectorAll('img').length).toBe(20);
    officeProdView.unmount();

    const stationeryProdView = renderRoute('/products/stationery-materials');
    expect(
      await screen.findByText(
        /Stationery Materials — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    const stationeryMarquee = document.querySelector(
      '[data-product-marquee="stationery-materials"]',
    );
    expect(stationeryMarquee).toBeInTheDocument();
    expect(stationeryMarquee?.querySelectorAll('img').length).toBe(20);
    stationeryProdView.unmount();

    const pantryProdView = renderRoute('/products/pantry-materials');
    expect(
      await screen.findByText(
        /Pantry Materials — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    const pantryMarquee = document.querySelector(
      '[data-product-marquee="pantry-materials"]',
    );
    expect(pantryMarquee).toBeInTheDocument();
    expect(pantryMarquee?.querySelectorAll('img').length).toBe(20);
    pantryProdView.unmount();

    const svcDetailView = renderRoute('/services/painting');
    const paintingHeroImg = await screen.findByAltText(
      /Indian commercial painter applying even interior wall coat/i,
      {},
      { timeout: 8000 },
    );
    expect(paintingHeroImg).toBeInTheDocument();
    expect(
      screen.queryByText(/Materials & Partner Brands Used for Painting Works/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Built for Commercial Reliability'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Explore More GFS Maintenance Trades'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText('Verified Indian Team')).not.toBeInTheDocument();
    expect(screen.queryByText('3D Flip')).not.toBeInTheDocument();
    expect(screen.queryByText('Orbital Tilt')).not.toBeInTheDocument();
    expect(screen.queryByText('Pulse Zoom')).not.toBeInTheDocument();

    const touchStage = paintingHeroImg.closest('[data-touch-mode]');
    expect(touchStage).toHaveAttribute('data-touch-mode', 'flip');
    expect(document.querySelector('[data-service-bg="painting"]')).toBeInTheDocument();
    if (touchStage) {
      fireEvent.pointerDown(touchStage, { clientX: 100, clientY: 100 });
      fireEvent.pointerUp(touchStage, { clientX: 100, clientY: 100 });
      expect(touchStage).toHaveAttribute('data-touch-mode', 'orbit');
      fireEvent.pointerDown(touchStage, { clientX: 100, clientY: 100 });
      fireEvent.pointerUp(touchStage, { clientX: 100, clientY: 100 });
      expect(touchStage).toHaveAttribute('data-touch-mode', 'zoom');
    }

    const seenGallerySrcs = new Set<string>();
    Object.values(SERVICE_GALLERY_MAP).forEach((slides) => {
      slides.forEach((slide) => {
        expect(seenGallerySrcs.has(slide.src)).toBe(false);
        seenGallerySrcs.add(slide.src);
      });
    });

    expect(screen.getAllByText('Interior Painting').length).toBeGreaterThan(0);
    expect(screen.queryByText(/Scope & Gallery/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/View Gallery & Details/i)).not.toBeInTheDocument();
    expect(
      screen.getByText('Decorative & Texture Painting'),
    ).toBeInTheDocument();
    expect(screen.getByText('Industrial Floor Coatings')).toBeInTheDocument();
    expect(screen.getByText('Smart & Thermal Paints')).toBeInTheDocument();
    svcDetailView.unmount();

    const elecDetailView = renderRoute('/services/electricals-electronics');
    expect(
      (await screen.findAllByText('Electrical Lighting', {}, { timeout: 8000 })).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText('Main Switch & Circuit Protection'),
    ).toBeInTheDocument();
    expect(screen.getByText('Wiring & Conduit Systems')).toBeInTheDocument();
    expect(screen.getByText('Power Distribution & Panels')).toBeInTheDocument();
    elecDetailView.unmount();

    const plumbDetailView = renderRoute('/services/plumbing');
    expect(
      (await screen.findAllByText('Water Supply Systems', {}, { timeout: 8000 })).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText('Drainage Systems')).toBeInTheDocument();
    expect(
      screen.getByText('Fire Fighting & Hydrant Systems'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('HVAC & Chilled Water Plumbing'),
    ).toBeInTheDocument();
    plumbDetailView.unmount();

    const carpDetailView = renderRoute('/services/carpentry');
    expect(
      (await screen.findAllByText('Rough Carpentry', {}, { timeout: 8000 })).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText('Finish Carpentry')).toBeInTheDocument();
    expect(
      screen.getByText('Corporate Interior Fit-Outs'),
    ).toBeInTheDocument();
    expect(screen.getByText('Modern Flooring & Decking')).toBeInTheDocument();
    carpDetailView.unmount();

    const fabDetailView = renderRoute('/services/fabrication');
    expect(
      (await screen.findAllByText('Pipe & Tube Fabrication', {}, { timeout: 8000 })).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText('Custom Furniture & Modular Units'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Gates, Grills & Security Work'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('CNC & Precision Fabrication'),
    ).toBeInTheDocument();
    fabDetailView.unmount();

    const civilDetailView = renderRoute('/services/civil');
    expect(
      (await screen.findAllByText('Site Development', {}, { timeout: 8000 })).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText('Building Construction')).toBeInTheDocument();
    expect(screen.getByText('Plastering & Masonry')).toBeInTheDocument();
    expect(
      screen.getByText('Renovation & Refurbishment'),
    ).toBeInTheDocument();
    civilDetailView.unmount();

    const glassDetailView = renderRoute('/services/toughened-glass');
    expect(
      (await screen.findAllByText('Architectural Glass', {}, { timeout: 8000 })).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText('Interior Glass')).toBeInTheDocument();
    expect(screen.getByText('Decorative Glass')).toBeInTheDocument();
    expect(screen.getByText('Safety & Security Glass')).toBeInTheDocument();
    expect(
      screen.getByText('Industrial & Specialty Glass'),
    ).toBeInTheDocument();
    glassDetailView.unmount();

    const vinylDetailView = renderRoute('/services/vinyl-film');
    expect(
      (await screen.findAllByText('Decorative Vinyl & Films', {}, { timeout: 8000 })).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText('Protective Vinyl & Films')).toBeInTheDocument();
    expect(screen.getByText('Vehicle Wraps & Graphics')).toBeInTheDocument();
    expect(
      screen.getByText('Window & Solar Control Films'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Industrial & Specialty Vinyl'),
    ).toBeInTheDocument();
    vinylDetailView.unmount();

    const carpetDetailView = renderRoute('/services/carpet-chair-shampooing');
    expect(
      (
        await screen.findAllByText(
          'Residential Carpet Shampooing',
          {},
          { timeout: 8000 },
        )
      ).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText('Commercial Carpet Shampooing'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Household Carpet Shampooing'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Industrial Carpet Shampooing'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Upholstered Chair Shampooing'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Office & Executive Chair Shampooing'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Industrial & Institutional Chair Shampooing'),
    ).toBeInTheDocument();
    expect(screen.getByText('Bulk Chair Servicing')).toBeInTheDocument();
    expect(screen.getByText('Industrial Seating Repair')).toBeInTheDocument();
    expect(
      screen.getByText('Auditorium & Stadium Seating'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Ergonomic Upgrade Services'),
    ).toBeInTheDocument();
    carpetDetailView.unmount();

    const tileDetailView = renderRoute('/services/tiles-marble-work');
    expect(
      (await screen.findAllByText('Wall Tile & Dado Work', {}, { timeout: 8000 })).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText('Tile Repair & Re-grouting')).toBeInTheDocument();
    expect(
      screen.getByText('Industrial Floor Tiling & Screeding'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Industrial Marble & Stone Cladding'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Industrial Marble Polishing & AMC'),
    ).toBeInTheDocument();
    tileDetailView.unmount();

    const restroomDetailView = renderRoute(
      '/services/urinal-water-tap-sensor-amc',
    );
    expect(
      (await screen.findAllByText('Comprehensive AMC Plans', {}, { timeout: 8000 })).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText('Smart Washroom Sensor Upgrades'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Industrial Sensor AMC & SLA Contracts'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Mirror Supply & Installation'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Mirror Replacement & Repair'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Industrial Mirror Maintenance & AMC'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Safety Mirrors & Traffic Management'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Smart & Specialty Mirror Systems'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Industrial Mirror Supply & Glazing'),
    ).toBeInTheDocument();
    restroomDetailView.unmount();
  }, 20000);

  it('renders Admin login portal and /enquiries route with Forgot password toggle', async () => {
    const adminView = renderRoute('/admin');
    expect(
      await screen.findByRole(
        'button',
        { name: /Sign In to Admin Editor/i },
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Forgot password\?/i }));
    expect(
      screen.getByRole('button', { name: /Authenticator App/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Reset Admin Passcode/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Back to Sign In/i }),
    ).toBeInTheDocument();
    adminView.unmount();

    renderRoute('/enquiries');
    expect(
      await screen.findByRole(
        'button',
        { name: /Sign In to Admin Editor/i },
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
  });

  it('renders AMC Services page and elaborates clicked AMC pillar in single page without route change', async () => {
    renderRoute('/amc-services');
    expect(
      await screen.findByText('Our AMC Services', {}, { timeout: 8000 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: /Annual Maintenance Contract/i }),
    ).toBeInTheDocument();
    expect(screen.queryByText('Book a Free Site Visit')).not.toBeInTheDocument();
    expect(screen.queryByText('Plan Your Annual Maintenance Contract')).not.toBeInTheDocument();
    expect(screen.getAllByText('HVAC').length).toBeGreaterThanOrEqual(2);
    expect(
      screen.getByText('Heating, Ventilation & Commercial Air Conditioning AMC'),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText('Benefit: Lower energy bills and longer equipment life.').length,
    ).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole('button', { name: '02 Inverter & UPS Services' }));
    expect(
      screen.getByText('Online UPS, Static Inverters & Battery Bank Care AMC'),
    ).toBeInTheDocument();
    expect(
      screen.getAllByAltText(/Online UPS cabinet and battery bank rack/i).length,
    ).toBeGreaterThanOrEqual(1);

    fireEvent.mouseEnter(screen.getByRole('button', { name: '03 FAS – Fire Alarm Systems' }));
    expect(
      screen.getByText('Benefit: Reliable early warning and safer premises.'),
    ).toBeInTheDocument();
    // Elaborated panel stays on clicked service until another service is clicked
    expect(
      screen.getByText('Online UPS, Static Inverters & Battery Bank Care AMC'),
    ).toBeInTheDocument();

    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '04 DG – Diesel Generators' }));
    expect(
      screen.getByText('Standby DG Set Preventive Care, B-Check & AMF Support AMC'),
    ).toBeInTheDocument();
    expect(
      screen.getAllByAltText(/Commercial standby diesel generator sets/i).length,
    ).toBeGreaterThanOrEqual(1);

    expect(
      screen.queryByText('Electrical Works AMC'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/GFS Operational Coverage/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Commercial Towers & MEP/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/All Services \(12\)/i),
    ).not.toBeInTheDocument();
  }, 12000);

  it('submits customer feedback on Contact page and stores it for Admin email reply', async () => {
    window.localStorage.clear();
    renderRoute('/contact');
    expect(
      await screen.findByText(/We Value Your Experience/i, {}, { timeout: 8000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Customer Reviews About Eagle GFS/i)).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('Enter your full name'), {
      target: { value: 'Deepak Menon' },
    });
    fireEvent.change(screen.getByPlaceholderText('you@company.com'), {
      target: { value: 'deepak@company.in' },
    });
    fireEvent.change(
      screen.getByPlaceholderText(/Tell us about our facility maintenance/i),
      { target: { value: 'Very responsive facility and plumbing team.' } },
    );
    fireEvent.click(screen.getByRole('button', { name: /Submit Customer Feedback/i }));

    expect(
      await screen.findByText(/deepak@company\.in/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Very responsive facility and plumbing team\./i),
    ).toBeInTheDocument();

    const {
      buildFeedbackReplyMailLinks,
      fetchAdminFeedbacks,
      replyToCustomerFeedback,
    } = await import('@/utils/feedbackDelivery');
    const list = await fetchAdminFeedbacks();
    expect(list).toHaveLength(1);
    const replied = await replyToCustomerFeedback(
      list[0],
      'Thank you Deepak, always happy to serve!',
      'eagleadmin',
    );
    expect(replied.reply?.text).toContain('Thank you Deepak');
    const links = buildFeedbackReplyMailLinks(replied, replied.reply!.text);
    expect(links.gmailUrl).toContain('deepak%40company.in');
  }, 12000);

  it('renders Blog index and individual SEO article pages cleanly', async () => {
    const blogView = renderRoute('/blog');
    expect(
      await screen.findByText(/Practical Insights on/i, {}, { timeout: 8000 }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Why Consistent Facility Care Matters for Modern Commercial Buildings'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('How AMC Maintenance Helps Businesses Prevent Unexpected Equipment Downtime'),
    ).toBeInTheDocument();
    blogView.unmount();

    renderRoute('/blog/how-amc-maintenance-prevents-equipment-downtime');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /How AMC Maintenance Helps Businesses Prevent Unexpected Equipment Downtime/i },
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/What Preventive AMC Servicing Actually Monitors/i),
    ).toBeInTheDocument();
  }, 12000);

  it('renders unique contextual corporate background sections across every major page', async () => {
    const routesWithExpectedBackdrops: readonly [string, string][] = [
      ['/', 'home-hero'],
      ['/about', 'about-hero'],
      ['/services', 'services-hero'],
      ['/products', 'products-hero'],
      ['/products/electricals-lightings', 'product-detail-hero-electricals-lightings'],
      ['/amc-services', 'amc-hero'],
      ['/blog', 'blog-hero'],
      ['/blog/how-amc-maintenance-prevents-equipment-downtime', 'blog-post-hero'],
      ['/contact', 'contact-hero'],
      ['/admin', 'admin-login-hero'],
      ['/nonexistent-page-404', 'not-found-bg'],
    ];

    for (const [routePath, expectedBg] of routesWithExpectedBackdrops) {
      const { container, unmount } = renderRoute(routePath);
      await waitFor(
        () => {
          expect(
            container.querySelector(`[data-page-bg="${expectedBg}"]`),
          ).toBeTruthy();
        },
        { timeout: 10000 },
      );
      expect(
        container.querySelector('[data-global-scroll-bg="true"]'),
      ).toBeTruthy();
      expect(
        container.querySelectorAll('[data-global-bg-scene]').length,
      ).toBe(6);
      if (
        routePath === '/about' ||
        routePath === '/services' ||
        routePath === '/products' ||
        routePath === '/contact'
      ) {
        const expectedHeroVariant = routePath.slice(1);
        expect(
          container.querySelector(`[data-hero-3d-variant="${expectedHeroVariant}"]`),
        ).toBeTruthy();
      }
      if (routePath === '/') {
        expect(
          container.querySelector('[data-why-choose-matrix="true"]'),
        ).toBeTruthy();
      }
      if (routePath === '/about') {
        expect(
          container.querySelector('[data-about-operations-gallery="true"]'),
        ).toBeTruthy();
      }
      if (routePath === '/products') {
        expect(
          container.querySelector('[data-supply-pipeline="true"]'),
        ).toBeTruthy();
      }
      if (routePath === '/products/electricals-lightings') {
        const brandTrack = container.querySelector('[data-marquee-direction="right"]');
        expect(brandTrack).toBeTruthy();
        expect(brandTrack?.className).toContain('animate-eg-marquee-brands-reverse');
      }
      unmount();
    }
    for (const [categoryId, deck] of Object.entries(MATERIAL_3D_DECK_MAP)) {
      const heroBg = MATERIAL_HERO_BACKDROP_MAP[categoryId];
      const singlePhoto = MATERIAL_SINGLE_SHOWCASE_MAP[categoryId];
      const gallery = PRODUCT_GALLERY_MAP[categoryId] ?? [];
      expect(heroBg).toBeTruthy();
      expect(singlePhoto?.src).toBeTruthy();
      expect(gallery).not.toContain(singlePhoto.src);
      expect(singlePhoto.src).not.toBe(heroBg);
      expect(deck.length).toBe(3);
      const deckSrcs = deck.map((s) => s.src);
      expect(new Set(deckSrcs).size).toBe(3);
      expect(deckSrcs).not.toContain(heroBg);
      for (const src of deckSrcs) {
        expect(gallery).not.toContain(src);
      }
      expect(gallery).not.toContain(heroBg);
    }
  }, 25000);

  it('renders numbered All Pages (01–10) editor inside authenticated Admin Portal', async () => {
    window.sessionStorage.setItem(
      'egfs_admin_session_v1',
      JSON.stringify({
        user: 'eagleadmin',
        role: 'owner',
        mode: 'local-preview',
        expiresAt: Date.now() + 60 * 60 * 1000,
      }),
    );

    const { container, unmount } = renderRoute('/admin');
    try {
      const allPagesTab = await screen.findByRole(
        'button',
        { name: /All Pages \(01–10\)/i },
        { timeout: 8000 },
      );
      fireEvent.click(allPagesTab);

      await waitFor(() => {
        expect(
          container.querySelector('[data-admin-numbered-pages="true"]'),
        ).toBeTruthy();
      });

      for (const expectedPage of [
        '01',
        'Home Page',
        '02',
        'About Us Page',
        '03',
        'Services Directory',
        '04',
        'All Service Pages',
        '05',
        'Materials Directory',
        '06',
        'All Material Pages',
        '07',
        'AMC Services Page',
        '08',
        'Blog & Articles',
        '09',
        'Contact & FAQs',
        '10',
        'Header, Footer & Brand',
      ]) {
        expect(screen.getAllByText(expectedPage).length).toBeGreaterThanOrEqual(1);
      }
    } finally {
      window.sessionStorage.removeItem('egfs_admin_session_v1');
      unmount();
    }
  });

  it('opens the clicked service detail page from anywhere on a Service card and Material card', async () => {
    const servicesView = renderRoute('/services');
    const serviceLink = await screen.findByRole(
      'link',
      { name: /Open Electrical Works/i },
      { timeout: 8000 },
    );
    fireEvent.click(serviceLink);
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /Electrical Works/i },
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    servicesView.unmount();

    const productsView = renderRoute('/products');
    const productLink = await screen.findByRole(
      'link',
      { name: /Open Electricals & Lighting/i },
      { timeout: 8000 },
    );
    fireEvent.click(productLink);
    expect(
      await screen.findByText(
        /Electricals & Lighting — Partner Brands Supplied/i,
        {},
        { timeout: 8000 },
      ),
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-material-3d-stage="electricals-lightings"]'),
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-supplied-3d-bento="electricals-lightings"]'),
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-procurement-relay="electricals-lightings"]'),
    ).toBeInTheDocument();
    expect(screen.getByText('Approved Commercial Brands')).toBeInTheDocument();
    expect(screen.queryByText(/Commercial Standard/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Ready for Bulk & Scheduled Delivery/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Request Quote for Line/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Next supplied line/i }),
    ).not.toBeInTheDocument();
    productsView.unmount();
  }, 15000);
});
